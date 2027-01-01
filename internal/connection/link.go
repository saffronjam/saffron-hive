package connection

import (
	"context"
	"errors"
	"log/slog"
	"math/rand/v2"
	"sync"
	"time"
)

type Phase string

const (
	Disabled      Phase = "DISABLED"
	Connecting    Phase = "CONNECTING"
	Connected     Phase = "CONNECTED"
	LocalOnly     Phase = "LOCAL_ONLY"
	Retrying      Phase = "RETRYING"
	Attention     Phase = "NEEDS_ATTENTION"
	WaitingBridge Phase = "WAITING_FOR_BRIDGE"
	Discovering   Phase = "DISCOVERING"
)

type Status struct {
	Phase    Phase
	Reason   Reason
	Attempts int
	Next     time.Time
	Limited  bool
}

var ErrDisabled = errors.New("integration is disabled")

// Attempt applies the saved settings and reports a later session loss via lost.
type Attempt func(ctx context.Context, lost func(error)) error

// Link serializes one provider's connection attempts, timer and teardown.
// Readers can inspect state even while a network operation is in flight.
type Link struct {
	op         sync.Mutex
	mu         sync.Mutex
	state      Status
	ctx        context.Context
	name       string
	attempt    Attempt
	generation uint64
	timer      *time.Timer
	closed     bool
}

func New(ctx context.Context, name string, attempt Attempt) *Link {
	return &Link{ctx: ctx, name: name, attempt: attempt, state: Status{Phase: Disabled}}
}

func (l *Link) Status() Status {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.state
}

func (l *Link) set(s Status) {
	l.mu.Lock()
	l.state = s
	l.mu.Unlock()
}

func (l *Link) invalidate() {
	l.generation++
	if l.timer != nil {
		l.timer.Stop()
		l.timer = nil
	}
}

// Apply reads the latest settings independently of the HTTP request lifetime.
func (l *Link) Apply() error {
	l.op.Lock()
	defer l.op.Unlock()
	return l.connect(1)
}

func (l *Link) connect(n int) error {
	if l.closed || l.ctx.Err() != nil {
		return context.Canceled
	}
	l.invalidate()
	generation := l.generation
	l.set(Status{Phase: Connecting, Attempts: n})
	err := l.attempt(l.ctx, func(err error) {
		go func() {
			l.op.Lock()
			defer l.op.Unlock()
			if generation == l.generation && l.ctx.Err() == nil && l.Status().Phase == Connected {
				l.fail(err, 0)
			}
		}()
	})
	switch {
	case errors.Is(err, ErrDisabled), l.ctx.Err() != nil:
		l.set(Status{Phase: Disabled})
		return nil
	case err != nil:
		l.fail(err, n)
	default:
		l.set(Status{Phase: Connected})
	}
	return err
}

func backoff(n int) time.Duration {
	base := 2 * time.Second << min(5, max(0, n-1))
	return min(time.Minute, base*4/5+rand.N(base*2/5))
}

func (l *Link) fail(err error, n int) {
	f := Classify(err)
	s := Status{Phase: Attention, Reason: f.Reason, Attempts: n}
	if !f.Permanent() {
		s.Phase = Retrying
		delay := max(backoff(n), f.After)
		s.Limited = f.After > 0
		s.Next = time.Now().Add(delay)
		generation := l.generation
		l.timer = time.AfterFunc(delay, func() {
			l.op.Lock()
			defer l.op.Unlock()
			if generation == l.generation {
				_ = l.connect(n + 1)
			}
		})
	}
	l.set(s)
	slog.Warn("integration connection failed", "provider", l.name, "reason", s.Reason, "attempts", n, "retry_at", s.Next)
}

// Retry skips a local backoff, respecting a provider's Retry-After.
func (l *Link) Retry() bool {
	if !l.op.TryLock() {
		return false
	}
	s := l.Status()
	if l.closed || l.ctx.Err() != nil || (s.Phase != Retrying && s.Phase != Attention) || (s.Limited && time.Now().Before(s.Next)) {
		l.op.Unlock()
		return false
	}
	l.invalidate()
	l.set(Status{Phase: Connecting, Attempts: s.Attempts + 1})
	go func() {
		defer l.op.Unlock()
		_ = l.connect(s.Attempts + 1)
	}()
	return true
}

// Remove invalidates pending work only after a successful deletion.
func (l *Link) Remove(fn func() error) error {
	l.op.Lock()
	defer l.op.Unlock()
	if err := fn(); err != nil {
		return err
	}
	l.invalidate()
	l.set(Status{Phase: Disabled})
	return nil
}

func (l *Link) Close() {
	l.op.Lock()
	defer l.op.Unlock()
	l.closed = true
	l.invalidate()
	l.set(Status{Phase: Disabled})
}

// Check serializes a read-only refresh with reconnects and configuration changes.
func (l *Link) Check(fn func() error) error {
	l.op.Lock()
	defer l.op.Unlock()
	if l.closed || l.ctx.Err() != nil || l.Status().Phase != Connected {
		return errors.New("integration is not connected")
	}
	err := fn()
	if err != nil && !errors.Is(err, context.Canceled) && l.ctx.Err() == nil {
		l.fail(err, 1)
	}
	return err
}
