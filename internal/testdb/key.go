package testdb

import (
	"crypto/rand"
	"encoding/hex"
	"os"

	"github.com/saffronjam/saffron-hive/internal/secrets"
)

// Key is shared by the test process and its migrated SQLite templates.
var Key = testKey()

func testKey() *secrets.Cipher {
	for _, field := range []secrets.Field{secrets.MQTT, secrets.Tuya, secrets.Dreame, secrets.Claude} {
		if err := os.Unsetenv(string(field)); err != nil {
			panic(err)
		}
	}
	var key [32]byte
	if _, err := rand.Read(key[:]); err != nil {
		panic(err)
	}
	if err := os.Setenv("HIVE_SECRET_KEY", hex.EncodeToString(key[:])); err != nil {
		panic(err)
	}
	c, err := secrets.Load()
	if err != nil {
		panic(err)
	}
	return c
}
