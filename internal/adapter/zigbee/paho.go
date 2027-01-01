package zigbee

import (
	"crypto/tls"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	paho "github.com/eclipse/paho.mqtt.golang"
	"github.com/eclipse/paho.mqtt.golang/packets"
	"github.com/saffronjam/saffron-hive/internal/connection"
	"github.com/saffronjam/saffron-hive/internal/mqtt"
)

const readyTimeout = 30 * time.Second

// maxReconnectInterval caps the exponential backoff paho applies between
// reconnection attempts. Its own ceiling is minutes long, which leaves the
// adapter parked well past the point a broker or network blip has cleared.
const maxReconnectInterval = 30 * time.Second

// PahoClient wraps the paho MQTT client to implement MQTTClient.
type PahoClient struct {
	client   paho.Client
	clientID string

	mu        sync.Mutex
	subs      []pahoSub
	connected chan error
	lost      func(error)
	state     ConnectionStateHandler
}

type pahoSub struct {
	topic    string
	qos      byte
	callback MessageHandler
}

// PahoConfig holds the configuration for creating a PahoClient.
type PahoConfig struct {
	Broker        string
	BrokerIP      string
	Username      string
	Password      string
	Transport     mqtt.Transport
	ClientID      string
	Lost          func(error)
	AutoReconnect bool
}

// NewPahoClient creates a new PahoClient from the given configuration.
func NewPahoClient(cfg PahoConfig) (*PahoClient, error) {
	address, serverName, err := cfg.Transport.DialTarget(cfg.Broker, cfg.BrokerIP)
	if err != nil {
		return nil, err
	}
	brokerURL := strings.ToLower(string(cfg.Transport)) + "://" + address

	p := &PahoClient{
		clientID:  cfg.ClientID,
		connected: make(chan error, 1),
		lost:      cfg.Lost,
	}

	opts := paho.NewClientOptions().
		AddBroker(brokerURL).
		SetClientID(cfg.ClientID).
		SetProtocolVersion(4).
		SetAutoReconnect(cfg.AutoReconnect).
		SetMaxReconnectInterval(maxReconnectInterval).
		SetConnectTimeout(10 * time.Second).
		SetKeepAlive(30 * time.Second).
		SetOnConnectHandler(p.onConnect).
		SetConnectionLostHandler(p.onConnectionLost)

	if cfg.Transport == mqtt.TLS && serverName != "" {
		opts.SetTLSConfig(&tls.Config{ServerName: serverName, MinVersion: tls.VersionTLS12})
	}
	if cfg.Username != "" {
		opts.SetUsername(cfg.Username)
	}
	if cfg.Password != "" {
		opts.SetPassword(cfg.Password)
	}

	p.client = paho.NewClient(opts)
	return p, nil
}

// Subscribe after CONNACK when the transport reader is active.
func (p *PahoClient) onConnect(c paho.Client) {
	p.mu.Lock()
	subs := append([]pahoSub(nil), p.subs...)
	p.mu.Unlock()

	for _, s := range subs {
		cb := s.callback
		token := c.Subscribe(s.topic, s.qos, func(_ paho.Client, msg paho.Message) {
			cb(&pahoMessage{msg: msg})
		})
		token.Wait()
		if err := token.Error(); err != nil {
			p.ready(err)
			return
		}
		if ack, ok := token.(*paho.SubscribeToken); ok && ack.Result()[s.topic] == 0x80 {
			p.ready(&connection.Failure{Reason: connection.Authentication, Err: errors.New("broker denied subscription")})
			return
		}
	}
	p.notifyConnectionState(true)
	p.ready(nil)
}

func (p *PahoClient) ready(err error) {
	select {
	case p.connected <- err:
	default:
	}
}

func (p *PahoClient) onConnectionLost(_ paho.Client, err error) {
	logger.Warn("mqtt connection lost", "client_id", p.clientID, "error", err)
	p.notifyConnectionState(false)
	if p.lost != nil {
		p.lost(err)
	}
}

// SetConnectionStateHandler registers a callback for ready/lost transitions.
func (p *PahoClient) SetConnectionStateHandler(handler ConnectionStateHandler) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.state = handler
}

func (p *PahoClient) notifyConnectionState(connected bool) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.state != nil {
		p.state(connected)
	}
}

// Connect waits for acknowledgment of every subscription.
func (p *PahoClient) Connect() error {
	token := p.client.Connect()
	token.Wait()
	if err := token.Error(); err != nil {
		switch {
		case errors.Is(err, packets.ErrorRefusedServerUnavailable):
			return &connection.Failure{Reason: connection.Unreachable, Err: err}
		case errors.Is(err, packets.ErrorRefusedBadUsernameOrPassword), errors.Is(err, packets.ErrorRefusedNotAuthorised):
			return &connection.Failure{Reason: connection.Authentication, Err: err}
		case errors.Is(err, packets.ErrorRefusedIDRejected), errors.Is(err, packets.ErrorRefusedBadProtocolVersion):
			return &connection.Failure{Reason: connection.Configuration, Err: err}
		}
		return err
	}
	select {
	case err := <-p.connected:
		return err
	case <-time.After(readyTimeout):
		return &connection.Failure{Reason: connection.Timeout, Err: fmt.Errorf("mqtt subscriptions timed out after %s", readyTimeout)}
	}
}

// Disconnect gracefully disconnects from the broker.
func (p *PahoClient) Disconnect(quiesce uint) {
	p.client.Disconnect(quiesce)
}

// IsConnectionOpen reports whether the broker link is live at this moment. It
// is false while a reconnect is in flight — the window in which paho accepts
// QoS 0 publishes and discards them.
func (p *PahoClient) IsConnectionOpen() bool {
	return p.client.IsConnectionOpen()
}

// Subscribe registers a callback for the given topic. When Connect() is
// called, OnConnectHandler issues the MQTT SUBSCRIBE for every registered
// topic from inside paho's ready-for-IO callback — avoiding the WSS race.
//
// If called after the client is already connected, it also issues the
// subscribe immediately so late-registered topics work.
func (p *PahoClient) Subscribe(topic string, qos byte, callback MessageHandler) error {
	p.mu.Lock()
	p.subs = append(p.subs, pahoSub{topic: topic, qos: qos, callback: callback})
	connected := p.client.IsConnected()
	p.mu.Unlock()

	if !connected {
		// Will be subscribed by onConnect when Connect() is called.
		return nil
	}

	token := p.client.Subscribe(topic, qos, func(_ paho.Client, msg paho.Message) {
		callback(&pahoMessage{msg: msg})
	})
	token.Wait()
	return token.Error()
}

// Publish sends a message to the given topic.
func (p *PahoClient) Publish(topic string, qos byte, retained bool, payload []byte) error {
	token := p.client.Publish(topic, qos, retained, payload)
	token.Wait()
	return token.Error()
}

type pahoMessage struct {
	msg paho.Message
}

func (m *pahoMessage) Topic() string   { return m.msg.Topic() }
func (m *pahoMessage) Payload() []byte { return m.msg.Payload() }
