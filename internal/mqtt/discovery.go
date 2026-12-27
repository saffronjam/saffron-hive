package mqtt

import (
	"cmp"
	"context"
	"errors"
	"net"
	"slices"
	"strings"
	"time"
	"unicode"

	"github.com/libp2p/zeroconf/v2"
	"github.com/miekg/dns"
)

const maxBrokers = 64

type browseFunc func(context.Context, string, string, chan<- *zeroconf.ServiceEntry, ...zeroconf.ClientOption) error

// Discover browses the server's multicast interfaces. It has no access to the
// saved connection, and never opens a connection to an advertised endpoint.
func Discover(ctx context.Context) ([]Broker, error) {
	return discover(ctx, zeroconf.Browse)
}

func discover(ctx context.Context, browse browseFunc) ([]Broker, error) {
	scan, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	type result struct {
		brokers []Broker
		err     error
	}
	services := map[string]Transport{"_mqtt._tcp": TCP, "_secure-mqtt._tcp": TLS}
	families := []zeroconf.IPType{zeroconf.IPv4, zeroconf.IPv6}
	results := make(chan result, len(services)*len(families))
	// Separate sockets let IPv4 discovery work on hosts with IPv6 disabled.
	for service, transport := range services {
		for _, family := range families {
			go func() {
				brokers, err := browseService(scan, browse, service, transport, family)
				results <- result{brokers, err}
			}()
		}
	}
	var brokers []Broker
	var available bool
	for range cap(results) {
		r := <-results
		available = available || r.err == nil
		brokers = append(brokers, r.brokers...)
	}
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	if !available && len(brokers) == 0 {
		return nil, errors.New("multicast unavailable")
	}
	slices.SortFunc(brokers, func(a, b Broker) int {
		return cmp.Or(strings.Compare(a.Host, b.Host), cmp.Compare(a.Port, b.Port),
			cmp.Compare(a.Transport, b.Transport), strings.Compare(a.Name, b.Name), strings.Compare(a.Address, b.Address))
	})
	brokers = slices.CompactFunc(brokers, func(a, b Broker) bool {
		return a.Host == b.Host && a.Port == b.Port && a.Transport == b.Transport
	})
	return brokers[:min(len(brokers), maxBrokers)], nil
}

func browseService(ctx context.Context, browse browseFunc, service string, transport Transport, family zeroconf.IPType) ([]Broker, error) {
	entries := make(chan *zeroconf.ServiceEntry)
	done := make(chan error, 1)
	go func() {
		done <- browse(ctx, service, "local", entries, zeroconf.SelectIPTraffic(family))
	}()
	var brokers []Broker
	for {
		select {
		case entry, ok := <-entries:
			if !ok {
				return brokers, <-done
			}
			if len(brokers) < maxBrokers {
				if b, valid := advertisedBroker(entry, transport); valid {
					brokers = append(brokers, b)
				}
			}
		case err := <-done:
			// A socket error can return before the library closes entries.
			return brokers, err
		}
	}
}

func advertisedBroker(entry *zeroconf.ServiceEntry, transport Transport) (Broker, bool) {
	if entry == nil || entry.Port < 1 || entry.Port > 65535 {
		return Broker{}, false
	}
	host := strings.ToLower(strings.TrimSuffix(entry.HostName, "."))
	if !validHost(host) {
		return Broker{}, false
	}
	var name [65]byte
	n, err := dns.PackDomainName(entry.Instance+".", name[:], 0, nil, false)
	if err != nil || n < 3 || int(name[0])+2 != n {
		return Broker{}, false
	}
	instance := strings.TrimSpace(strings.Map(func(r rune) rune {
		if !unicode.IsPrint(r) {
			return -1
		}
		return r
	}, string(name[1:n-1])))
	if instance == "" {
		return Broker{}, false
	}
	for _, addresses := range [][]net.IP{entry.AddrIPv4, entry.AddrIPv6} {
		for _, ip := range addresses {
			if ip.IsGlobalUnicast() {
				return Broker{Name: instance, Host: host, Address: ip.String(), Port: entry.Port, Transport: transport}, true
			}
		}
	}
	return Broker{}, false
}
