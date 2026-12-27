package mqtt

import (
	"context"
	"errors"
	"net"
	"slices"
	"testing"
	"time"

	"github.com/libp2p/zeroconf/v2"
)

func TestDiscoverServices(t *testing.T) {
	browse := func(ctx context.Context, service, domain string, out chan<- *zeroconf.ServiceEntry, _ ...zeroconf.ClientOption) error {
		defer close(out)
		deadline, ok := ctx.Deadline()
		if !ok || time.Until(deadline) > 4*time.Second {
			t.Error("unbounded discovery")
		}
		if domain != "local" {
			t.Errorf("wrong domain %q", domain)
		}
		port := map[string]int{"_mqtt._tcp": 18883, "_secure-mqtt._tcp": 28883}[service]
		e := &zeroconf.ServiceEntry{
			ServiceRecord: zeroconf.ServiceRecord{Instance: `Hive\032LAN`},
			HostName:      "Office.LOCAL.", Port: port,
			AddrIPv4: []net.IP{net.ParseIP("192.0.2.6")},
			Text:     []string{"transport=wss", "password=ignored", "port=443"},
		}
		out <- e
		out <- e
		bad := *e
		bad.HostName = "hive.local@elsewhere."
		out <- &bad
		return nil
	}
	got, err := discover(t.Context(), browse)
	want := []Broker{
		{Name: "Hive LAN", Host: "office.local", Address: "192.0.2.6", Port: 18883, Transport: TCP},
		{Name: "Hive LAN", Host: "office.local", Address: "192.0.2.6", Port: 28883, Transport: TLS},
	}
	if err != nil || !slices.Equal(got, want) {
		t.Fatalf("got %+v, %v", got, err)
	}
}

func TestDiscoverPartialFailure(t *testing.T) {
	got, err := discover(t.Context(), func(_ context.Context, service, _ string, out chan<- *zeroconf.ServiceEntry, _ ...zeroconf.ClientOption) error {
		if service == "_mqtt._tcp" {
			return errors.New("unavailable")
		}
		out <- &zeroconf.ServiceEntry{ServiceRecord: zeroconf.ServiceRecord{Instance: "Office"}, HostName: "office.local.", Port: 443,
			AddrIPv6: []net.IP{net.ParseIP("fe80::5"), net.ParseIP("fd00::7")}}
		return nil
	})
	if err != nil || len(got) != 1 || got[0].Transport != TLS || got[0].Address != "fd00::7" {
		t.Fatalf("%+v, %v", got, err)
	}
}

func TestDiscoverEmptyUnavailableAndCanceled(t *testing.T) {
	for _, test := range []struct {
		name   string
		err    error
		cancel bool
	}{
		{"empty", nil, false}, {"no socket", errors.New("no socket"), false}, {"canceled", nil, true},
	} {
		t.Run(test.name, func(t *testing.T) {
			ctx, cancel := context.WithCancel(t.Context())
			defer cancel()
			if test.cancel {
				cancel()
			}
			got, err := discover(ctx, func(context.Context, string, string, chan<- *zeroconf.ServiceEntry, ...zeroconf.ClientOption) error {
				return test.err
			})
			if len(got) != 0 || (err != nil) != (test.err != nil || test.cancel) || test.cancel && !errors.Is(err, context.Canceled) {
				t.Fatalf("%+v, %v", got, err)
			}
		})
	}
}

func TestMalformedAdvertisement(t *testing.T) {
	for _, test := range []struct {
		host string
		port int
		ip   string
	}{
		{"", 1883, "192.0.2.1"}, {"mqtt.local.", 0, "192.0.2.1"}, {"mqtt.local.", 65536, "192.0.2.1"},
		{"mqtt.local/path", 1883, "192.0.2.1"}, {"mqtt.local:8883", 1883, "192.0.2.1"},
		{"mqtt.local.", 1883, "127.0.0.1"}, {"mqtt.local.", 1883, "224.0.0.251"},
		{"mqtt.local.", 1883, "0.0.0.0"}, {"mqtt.local.", 1883, ""},
	} {
		e := &zeroconf.ServiceEntry{ServiceRecord: zeroconf.ServiceRecord{Instance: "Office"}, HostName: test.host, Port: test.port, AddrIPv4: []net.IP{net.ParseIP(test.ip)}}
		if _, ok := advertisedBroker(e, TCP); ok {
			t.Errorf("accepted %+v", test)
		}
	}
}
