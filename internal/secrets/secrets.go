// Package secrets protects recoverable credentials and resolves deployment overrides.
package secrets

import (
	"crypto/aes"
	"crypto/cipher"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"os"
	"strings"
)

const (
	prefix         = "hive:v1:"
	Redacted       = "********"
	JWT            = "jwt.secret"
	MQTT     Field = "HIVE_MQTT_PASSWORD"
	Tuya     Field = "HIVE_TUYA_ACCESS_SECRET"
	Dreame   Field = "HIVE_DREAME_PASSWORD"
	Claude   Field = "HIVE_CLAUDE_TOKEN"
)

type Field string

func (f Field) Managed() bool {
	if f == "" {
		return false
	}
	_, set := os.LookupEnv(string(f))
	return set
}

// Input accepts a blank or redacted placeholder for a managed field.
func (f Field) Input(input, saved string) (string, error) {
	if value, set := os.LookupEnv(string(f)); set {
		if input != "" && input != Redacted {
			return "", errors.New("credential is managed by the environment")
		}
		return value, nil
	}
	if input == Redacted {
		return saved, nil
	}
	return input, nil
}

type Cipher struct{ aead cipher.AEAD }

func Load() (*Cipher, error) {
	key, err := hex.DecodeString(os.Getenv("HIVE_SECRET_KEY"))
	if err != nil || len(key) != 32 {
		return nil, errors.New("HIVE_SECRET_KEY is required and must contain 64 hexadecimal digits")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	gcm, err := cipher.NewGCMWithRandomNonce(block)
	if err != nil {
		return nil, err
	}
	return &Cipher{gcm}, nil
}

func (c *Cipher) Seal(field, value string) string {
	if value == "" {
		return ""
	}
	sealed := c.aead.Seal(nil, nil, []byte(value), []byte(prefix+field))
	return prefix + base64.RawStdEncoding.EncodeToString(sealed)
}

var errInvalid = errors.New("cannot authenticate stored secret, check HIVE_SECRET_KEY and database integrity")

func (c *Cipher) Open(field, value string) (string, error) {
	if value == "" {
		return "", nil
	}
	encoded, ok := strings.CutPrefix(value, prefix)
	if !ok {
		return "", errInvalid
	}
	sealed, err := base64.RawStdEncoding.Strict().DecodeString(encoded)
	if err != nil {
		return "", errInvalid
	}
	clear, err := c.aead.Open(nil, nil, sealed, []byte(prefix+field))
	if err != nil {
		return "", errInvalid
	}
	return string(clear), nil
}

func (c *Cipher) Read(f Field, stored string) (string, error) {
	saved, err := c.Open(string(f), stored)
	if err != nil {
		return "", err
	}
	return f.Input(Redacted, saved)
}

// Write keeps the encrypted fallback intact while an override is present.
func (c *Cipher) Write(f Field, value string) *string {
	if f.Managed() {
		return nil
	}
	sealed := c.Seal(string(f), value)
	return &sealed
}
