package zigbee

import (
	"testing"

	"github.com/saffronjam/saffron-hive/internal/mqtt"
)

func TestPahoBrokerTransport(t *testing.T) {
	for transport, want := range map[mqtt.Transport]string{
		mqtt.TCP: "tcp://broker.local:2883", mqtt.TLS: "tls://broker.local:2883",
		mqtt.WS: "ws://broker.local:2883/mqtt", mqtt.WSS: "wss://broker.local:2883/mqtt",
	} {
		broker := "broker.local:2883"
		if transport == mqtt.WS || transport == mqtt.WSS {
			broker += "/mqtt"
		}
		client, err := NewPahoClient(PahoConfig{Transport: transport, Broker: broker})
		if err != nil {
			t.Fatal(err)
		}
		reader := client.client.OptionsReader()
		servers := reader.Servers()
		if len(servers) != 1 || servers[0].String() != want {
			t.Errorf("%s servers = %v", transport, servers)
		}
		if cfg := reader.TLSConfig(); cfg != nil && cfg.InsecureSkipVerify {
			t.Fatal("certificate verification disabled")
		}
	}
}

func TestPahoDialsAdvertisedIPAndVerifiesTLSHostname(t *testing.T) {
	client, err := NewPahoClient(PahoConfig{Transport: mqtt.TLS, Broker: "lab.local:9883", BrokerIP: "fd00::7"})
	if err != nil {
		t.Fatal(err)
	}
	reader := client.client.OptionsReader()
	if got := reader.Servers()[0].String(); got != "tls://[fd00::7]:9883" {
		t.Fatalf("URL %s", got)
	}
	if tls := reader.TLSConfig(); tls == nil || tls.ServerName != "lab.local" || tls.InsecureSkipVerify {
		t.Fatal("TLS must verify lab.local")
	}
	for _, bad := range []PahoConfig{
		{Transport: mqtt.WSS, Broker: "lab.local:9883", BrokerIP: "192.0.2.7"},
		{Transport: mqtt.TCP, Broker: "lab.local:0", BrokerIP: "192.0.2.7"},
		{Transport: mqtt.TLS, Broker: "user@lab.local:443", BrokerIP: "192.0.2.7"},
		{Transport: mqtt.TLS, Broker: "lab.local:443", BrokerIP: "127.0.0.1"},
		{Transport: mqtt.TLS, Broker: "lab.local:443", BrokerIP: "not-an-ip"},
	} {
		if _, err := NewPahoClient(bad); err == nil {
			t.Errorf("accepted %+v", bad)
		}
	}
}
