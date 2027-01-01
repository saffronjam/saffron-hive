// Package connection owns recovery of saved integration connections.
package connection

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type Reason string

const (
	Authentication Reason = "AUTHENTICATION_FAILED"
	Subscription   Reason = "SUBSCRIPTION_EXPIRED"
	Configuration  Reason = "INVALID_CONFIGURATION"
	Certificate    Reason = "TLS_FAILED"
	RateLimit      Reason = "RATE_LIMITED"
	DNS            Reason = "DNS"
	Unreachable    Reason = "UNREACHABLE"
	Timeout        Reason = "TIMEOUT"
	Failed         Reason = "FAILED"
)

type Failure struct {
	Reason     Reason
	StatusCode int
	After      time.Duration
	Err        error
}

func (f *Failure) Error() string { return f.Err.Error() }
func (f *Failure) Unwrap() error { return f.Err }
func (f Failure) Permanent() bool {
	switch f.Reason {
	case Authentication, Subscription, Configuration, Certificate:
		return true
	}
	return false
}

func HTTPError(service string, resp *http.Response) *Failure {
	f := &Failure{Reason: Failed, StatusCode: resp.StatusCode, Err: fmt.Errorf("%s returned HTTP %d", service, resp.StatusCode)}
	switch resp.StatusCode {
	case http.StatusUnauthorized, http.StatusForbidden:
		f.Reason = Authentication
	case http.StatusTooManyRequests:
		f.Reason = RateLimit
	}
	if v := resp.Header.Get("Retry-After"); v != "" {
		if seconds, err := strconv.ParseUint(v, 10, 32); err == nil {
			f.After = time.Duration(seconds) * time.Second
		} else if date, err := http.ParseTime(v); err == nil {
			f.After = max(0, time.Until(date))
		}
	}
	return f
}

func Classify(err error) Failure {
	var failure *Failure
	if errors.As(err, &failure) {
		return *failure
	}
	f := Failure{Reason: Failed, Err: err}
	var dns *net.DNSError
	var netErr net.Error
	var tlsErr *tls.CertificateVerificationError
	var invalid x509.CertificateInvalidError
	var authority x509.UnknownAuthorityError
	var host x509.HostnameError
	msg := strings.ToLower(err.Error())
	switch {
	case errors.As(err, &dns), strings.Contains(msg, "no such host"):
		f.Reason = DNS
	case errors.Is(err, context.DeadlineExceeded), errors.As(err, &netErr) && netErr.Timeout(), strings.Contains(msg, "timeout"):
		f.Reason = Timeout
	case errors.As(err, &tlsErr), errors.As(err, &invalid), errors.As(err, &authority), errors.As(err, &host):
		f.Reason = Certificate
	case errors.Is(err, io.EOF), errors.As(err, &netErr), strings.Contains(msg, "refused"), strings.Contains(msg, "unreachable"):
		f.Reason = Unreachable
	}
	return f
}
