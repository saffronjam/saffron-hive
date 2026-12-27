package mqtt

import (
	"fmt"
	"net"
	"net/netip"
	"regexp"
	"strconv"
	"strings"
)

// Transport identifies the framing and encryption of the broker connection.
type Transport string

const (
	TCP Transport = "TCP"
	TLS Transport = "TLS"
	WS  Transport = "WS"
	WSS Transport = "WSS"
)

type Broker struct {
	Name      string
	Host      string
	Address   string
	Port      int
	Transport Transport
}

// DialTarget keeps the certificate name when a .local address is supplied
// by DNS-SD and the operating system has no multicast resolver.
func (t Transport) DialTarget(broker, ip string) (address, serverName string, err error) {
	switch t {
	case TCP, TLS, WS, WSS:
	default:
		return "", "", fmt.Errorf("unknown MQTT transport")
	}
	if ip == "" {
		return broker, "", nil
	}
	host, port, err := net.SplitHostPort(broker)
	number, portErr := strconv.ParseUint(port, 10, 16)
	addr, ipErr := netip.ParseAddr(ip)
	if err != nil || portErr != nil || number == 0 || !validHost(host) || !strings.HasSuffix(host, ".local") ||
		ipErr != nil || !addr.IsGlobalUnicast() || addr.Zone() != "" || (t != TCP && t != TLS) {
		return "", "", fmt.Errorf("invalid discovered MQTT endpoint")
	}
	return net.JoinHostPort(addr.String(), port), host, nil
}

var hostLabel = regexp.MustCompile(`^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$`)

func validHost(host string) bool {
	if len(host) > 253 || host == "localhost" || strings.HasSuffix(host, ".localhost") {
		return false
	}
	for label := range strings.SplitSeq(host, ".") {
		if !hostLabel.MatchString(label) {
			return false
		}
	}
	return true
}
