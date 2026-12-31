package secrets

import (
	"strings"
	"testing"
)

func TestAuthenticatedEncryption(t *testing.T) {
	for _, input := range []string{"", "abcd", strings.Repeat("x", 64), strings.Repeat("a", 66)} {
		t.Setenv("HIVE_SECRET_KEY", input)
		if _, err := Load(); err == nil {
			t.Fatal("accepted invalid key")
		}
	}
	t.Setenv("HIVE_SECRET_KEY", strings.Repeat("ef", 32))
	c, err := Load()
	if err != nil {
		t.Fatal(err)
	}
	stored := c.Seal("tuya.local_key:a", "value")
	if !strings.HasPrefix(stored, "hive:v1:") || stored == c.Seal("tuya.local_key:a", "value") {
		t.Fatal("invalid envelope or reused nonce")
	}
	if v, err := c.Open("tuya.local_key:a", stored); err != nil || v != "value" {
		t.Fatal("round trip failed")
	}
	for _, input := range []string{"value", stored[:len(stored)-1], strings.Replace(stored, "v1", "v2", 1), stored + "xyz"} {
		if _, err := c.Open("tuya.local_key:a", input); err == nil {
			t.Fatal("accepted unauthenticated value")
		}
	}
	for _, field := range []string{"tuya.local_key:b", JWT, string(MQTT)} {
		if _, err := c.Open(field, stored); err == nil {
			t.Fatal("accepted swapped field")
		}
	}
}
