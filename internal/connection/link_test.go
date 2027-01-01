package connection

import (
	"context"
	"errors"
	"net"
	"net/http"
	"sync/atomic"
	"testing"
	"testing/synctest"
	"time"
)

func TestColdStartBackoffAndRecovery(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		var n atomic.Int32
		l := New(t.Context(), "mqtt", func(context.Context, func(error)) error {
			if n.Add(1) <= 9 {
				return &net.DNSError{Err: "blocked", Name: "example.invalid"}
			}
			return nil
		})
		defer l.Close()
		if err := l.Apply(); err == nil {
			t.Fatal("expected startup failure")
		}
		for i := 1; i <= 9; i++ {
			s := l.Status()
			delay := time.Until(s.Next)
			base := 2 * time.Second << min(5, i-1)
			if s.Phase != Retrying || s.Reason != DNS || s.Attempts != i || delay < base*4/5 || delay > min(base*6/5, time.Minute) {
				t.Fatalf("failure %d: %+v", i, s)
			}
			time.Sleep(delay - time.Nanosecond)
			synctest.Wait()
			if count := int(n.Load()); count != i {
				t.Fatalf("retry %d was early", count)
			}
			time.Sleep(time.Nanosecond)
			synctest.Wait()
		}
		if got := l.Status(); got != (Status{Phase: Connected}) {
			t.Fatalf("after recovery: %+v", got)
		}
		time.Sleep(time.Hour)
		if n.Load() != 10 || l.Retry() {
			t.Fatal("unexpected attempt after success")
		}
	})
}

func TestOperatorActionAndRetryOverlap(t *testing.T) {
	for _, reason := range []Reason{Subscription, Authentication, Certificate, Configuration} {
		t.Run(string(reason), func(t *testing.T) {
			synctest.Test(t, func(t *testing.T) {
				n := 0
				done := make(chan struct{})
				l := New(t.Context(), "cloud", func(context.Context, func(error)) error {
					n++
					if n == 1 {
						return &Failure{Reason: reason, Err: errors.New("private")}
					}
					<-done
					return nil
				})
				defer l.Close()
				_ = l.Apply()
				time.Sleep(time.Hour)
				synctest.Wait()
				if s := l.Status(); s.Phase != Attention || !s.Next.IsZero() || n != 1 {
					t.Fatal(s, n)
				}
				if !l.Retry() {
					t.Fatal("retry declined")
				}
				synctest.Wait()
				if l.Status().Phase != Connecting || l.Retry() {
					t.Fatal("overlapping attempt")
				}
				close(done)
				synctest.Wait()
				if n != 2 || l.Status().Phase != Connected {
					t.Fatal(n, l.Status())
				}
			})
		})
	}
}

func TestRateLimitAndSessionLoss(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		var lost func(error)
		n := 0
		l := New(t.Context(), "cloud", func(_ context.Context, notify func(error)) error {
			n++
			lost = notify
			return nil
		})
		defer l.Close()
		if err := l.Apply(); err != nil {
			t.Fatal(err)
		}
		old := lost
		old(HTTPError("test", &http.Response{StatusCode: 429, Header: http.Header{"Retry-After": {"180"}}}))
		synctest.Wait()
		if s := l.Status(); s.Phase != Retrying || s.Reason != RateLimit || time.Until(s.Next) != 3*time.Minute || l.Retry() {
			t.Fatal(s)
		}
		time.Sleep(3 * time.Minute)
		synctest.Wait()
		old(context.DeadlineExceeded)
		synctest.Wait()
		if s := l.Status(); s.Phase != Connected || n != 2 {
			t.Fatal("retired session changed current status", s)
		}
		lost(context.DeadlineExceeded)
		synctest.Wait()
		if l.Status().Reason != Timeout || !l.Retry() {
			t.Fatal(l.Status())
		}
		synctest.Wait()
		time.Sleep(time.Hour)
		if n != 3 {
			t.Fatal("stale timer triggered", n)
		}
	})
}

func TestCancellation(t *testing.T) {
	for _, action := range []string{"disable", "remove", "stop", "shutdown", "save", "rejected deletion"} {
		t.Run(action, func(t *testing.T) {
			synctest.Test(t, func(t *testing.T) {
				ctx, cancel := context.WithCancel(t.Context())
				defer cancel()
				n := 0
				l := New(ctx, "test", func(context.Context, func(error)) error {
					n++
					if n == 1 {
						return errors.New("temporary outage")
					}
					if action == "disable" {
						return ErrDisabled
					}
					return nil
				})
				defer l.Close()
				_ = l.Apply()
				want := 1
				switch action {
				case "disable", "save":
					want = 2
					if err := l.Apply(); err != nil {
						t.Fatal(err)
					}
				case "remove":
					if err := l.Remove(func() error { return nil }); err != nil {
						t.Fatal(err)
					}
				case "rejected deletion":
					want = 2
					if l.Remove(func() error { return errors.New("conflict") }) == nil {
						t.Fatal("expected conflict")
					}
				case "shutdown":
					cancel()
				case "stop":
					l.Close()
				}
				time.Sleep(time.Hour)
				synctest.Wait()
				if n != want || l.Retry() {
					t.Fatalf("%d attempts, want %d", n, want)
				}
			})
		})
	}
}
