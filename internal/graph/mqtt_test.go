package graph

import (
	"context"
	"errors"
	"testing"

	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/mqtt"
	"github.com/saffronjam/saffron-hive/internal/secrets"
	"github.com/saffronjam/saffron-hive/internal/store"
)

type brokerController struct {
	mockIntegrationController
	tests []store.Zigbee2MQTTConfig
}

func (c *brokerController) TestZigbee2MQTT(_ context.Context, cfg store.Zigbee2MQTTConfig) error {
	c.tests = append(c.tests, cfg)
	return nil
}

func TestMqttBrokerDiscovery(t *testing.T) {
	const query = `mutation { discoverMqttBrokers { available brokers { name host address port transport } } }`
	if r := rebuildWithAuth(t, newMockStore(), nil).query(t, query, nil); len(r.Errors) == 0 {
		t.Fatal("anonymous discovery succeeded")
	}
	env := newTestEnv(t)
	controller := &brokerController{}
	env.resolver.Zigbee2MQTT = controller
	for _, tc := range []struct {
		brokers []mqtt.Broker
		err     error
		want    string
	}{
		{nil, nil, `{"discoverMqttBrokers":{"available":true,"brokers":[]}}`},
		{nil, errors.New("internal network detail"), `{"discoverMqttBrokers":{"available":false,"brokers":[]}}`},
		{[]mqtt.Broker{{Name: "Lab", Host: "lab.local", Address: "192.0.2.3", Port: 9911, Transport: mqtt.TLS}}, nil,
			`{"discoverMqttBrokers":{"available":true,"brokers":[{"name":"Lab","host":"lab.local","address":"192.0.2.3","port":9911,"transport":"TLS"}]}}`},
	} {
		env.resolver.DiscoverMQTT = func(context.Context) ([]mqtt.Broker, error) { return tc.brokers, tc.err }
		response := env.query(t, query, nil)
		if len(response.Errors) > 0 || string(response.Data) != tc.want {
			t.Fatalf("%s, %+v", response.Data, response.Errors)
		}
	}
	if len(controller.tests) != 0 || controller.reconnects != 0 || env.store.zigbee2mqttCfg != nil {
		t.Fatal("discovery contacted or saved a broker")
	}
}

func TestMQTTStoredPasswordIsBoundToBrokerAndTransport(t *testing.T) {
	st := newMockStore()
	controller := &brokerController{}
	m := &mutationResolver{&Resolver{Store: st, Zigbee2MQTT: controller}}
	ctx := t.Context()
	input := z2mInput(false, nil, nil)
	input.Username = "device"
	input.Password = "stored"
	input.Transport = model.MqttTransportWss
	if _, err := m.UpdateZigbee2MqttConfig(ctx, input, 0); err != nil {
		t.Fatal(err)
	}
	input.Password = secrets.Redacted
	for _, change := range []func(*model.Zigbee2MqttConfigInput){
		func(in *model.Zigbee2MqttConfigInput) { in.Broker = "other.local:2883" },
		func(in *model.Zigbee2MqttConfigInput) { in.Transport = model.MqttTransportTLS },
	} {
		in := input
		change(&in)
		if _, err := m.TestZigbee2MqttConnection(ctx, in); err == nil {
			t.Fatal("test accepted a stored password for another endpoint")
		}
		if _, err := m.UpdateZigbee2MqttConfig(ctx, in, 1); err == nil {
			t.Fatal("save accepted a stored password for another endpoint")
		}
	}
	if controller.reconnects != 1 || len(controller.tests) != 0 {
		t.Fatal("changed endpoint contacted")
	}
	if _, err := m.TestZigbee2MqttConnection(ctx, input); err != nil {
		t.Fatal(err)
	}
	if len(controller.tests) != 1 || controller.tests[0].Password != "stored" {
		t.Fatal("saved credentials unavailable on same endpoint")
	}
	input.Broker = "office.local:9883"
	input.BrokerIP = "192.0.2.21"
	input.Password = "fresh"
	input.Transport = model.MqttTransportTLS
	if _, err := m.TestZigbee2MqttConnection(ctx, input); err != nil {
		t.Fatal(err)
	}
	if len(controller.tests) != 2 || controller.tests[1].Transport != mqtt.TLS || controller.tests[1].Password != "fresh" {
		t.Fatal("test used wrong credentials or transport")
	}
	got, err := m.UpdateZigbee2MqttConfig(ctx, input, 1)
	if err != nil || controller.reconnects != 2 || got.Config.BrokerIP != input.BrokerIP || got.Config.Transport != model.MqttTransportTLS || got.Config.Password != secrets.Redacted {
		t.Fatalf("save failed: %v", err)
	}
}

func TestMQTTRejectsRedirectedPassword(t *testing.T) {
	existing := &store.Zigbee2MQTTConfig{Broker: "lab.local:443", BrokerIP: "192.0.2.1", Transport: mqtt.TLS, Password: "saved"}
	input := z2mInput(false, nil, nil)
	input.Transport = model.MqttTransportTLS
	input.Broker = existing.Broker
	input.Password = secrets.Redacted
	for _, addr := range []string{"", "192.0.2.2"} {
		input.BrokerIP = addr
		if _, err := zigbee2MQTTConnection(existing, input); err == nil {
			t.Errorf("accepted stored password with IP %q", addr)
		}
	}
}

func TestManagedCredentialsDuringSetup(t *testing.T) {
	env := newTestEnv(t)
	for _, f := range []secrets.Field{secrets.MQTT, secrets.Tuya, secrets.Dreame, secrets.Claude} {
		t.Setenv(string(f), "managed-credential")
	}
	result := env.query(t, `query { managedCredentials { mqttPassword tuyaAccessSecret dreamePassword claudeToken } zigbee2MqttConfig { password } }`, nil)
	if len(result.Errors) != 0 || string(result.Data) != `{"managedCredentials":{"mqttPassword":true,"tuyaAccessSecret":true,"dreamePassword":true,"claudeToken":true},"zigbee2MqttConfig":null}` {
		t.Fatalf("setup flags: %+v", result)
	}
	controller := &brokerController{}
	m := &mutationResolver{&Resolver{Store: newMockStore(), Zigbee2MQTT: controller}}
	input := z2mInput(false, nil, nil)
	input.Password = ""
	ctx := t.Context()
	if _, err := m.TestZigbee2MqttConnection(ctx, input); err != nil || len(controller.tests) != 1 || controller.tests[0].Password != "managed-credential" {
		t.Fatal("missing environment credential on initial test")
	}
	if res, err := m.UpdateZigbee2MqttConfig(ctx, input, 0); err != nil || res.Config.Password != secrets.Redacted {
		t.Fatal("expected redacted response")
	}
	input.Password = "replacement"
	if _, err := m.UpdateZigbee2MqttConfig(ctx, input, 1); err == nil {
		t.Fatal("accepted managed password edit")
	}
	input.Password = secrets.Redacted
	input.Broker = "other:1883"
	if _, err := m.TestZigbee2MqttConnection(ctx, input); err == nil || len(controller.tests) != 1 {
		t.Fatal("redirected environment password")
	}
	if _, err := m.UpdateTuyaConfig(ctx, model.TuyaConfigInput{AccessSecret: "replacement"}, 0); err == nil {
		t.Fatal("accepted managed Tuya secret edit")
	}
	if _, err := m.dreameConfigInput(ctx, model.DreameConfigInput{Email: "owner@example.com", Region: "eu", Password: "replacement"}); err == nil {
		t.Fatal("accepted managed Dreame password edit")
	}
}
