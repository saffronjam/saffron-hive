package local

import (
	"context"
	"crypto/md5"
	"encoding/json"
	"net"
	"sync"
	"syscall"
)

// udpBroadcastKey is the well-known key Tuya uses to encrypt v3.3+ discovery
// broadcasts on UDP 6667 (md5 of a fixed string).
var udpBroadcastKey = func() []byte { h := md5.Sum([]byte("yGAdlopoPVldABfn")); return h[:] }()

// Discovered is a device seen on the LAN via UDP broadcast.
type Discovered struct {
	GwID    string
	IP      string
	Version string
}

// soReusePort is SO_REUSEPORT on Linux (the deploy target); not exported by the
// stdlib syscall package on all platforms.
const soReusePort = 0x0F

// reuseControl sets SO_REUSEADDR/SO_REUSEPORT so the discovery listener can
// co-bind the broadcast ports alongside other consumers (e.g. the Tuya app).
func reuseControl(_, _ string, c syscall.RawConn) error {
	var serr error
	if err := c.Control(func(fd uintptr) {
		if e := syscall.SetsockoptInt(int(fd), syscall.SOL_SOCKET, syscall.SO_REUSEADDR, 1); e != nil {
			serr = e
			return
		}
		serr = syscall.SetsockoptInt(int(fd), syscall.SOL_SOCKET, soReusePort, 1)
	}); err != nil {
		return err
	}
	return serr
}

// Watch listens for LAN address changes independently of cloud discovery.
func Watch(ctx context.Context, report func(Discovered)) {
	lc := net.ListenConfig{Control: reuseControl}
	var wg sync.WaitGroup
	for _, addr := range []string{":6666", ":6667"} {
		pc, err := lc.ListenPacket(ctx, "udp4", addr)
		if err != nil {
			continue
		}
		wg.Go(func() {
			stop := context.AfterFunc(ctx, func() { _ = pc.Close() })
			defer stop()
			defer func() { _ = pc.Close() }()
			buf := make([]byte, 2048)
			for ctx.Err() == nil {
				n, from, err := pc.ReadFrom(buf)
				if err != nil {
					return
				}
				if d, ok := parseBroadcast(buf[:n]); ok && from.(*net.UDPAddr).IP.Equal(net.ParseIP(d.IP)) {
					report(d)
				}
			}
		})
	}
	wg.Wait()
}

func parseBroadcast(data []byte) (Discovered, bool) {
	msg, _, err := decodeFrame(data, nil)
	if err != nil {
		return Discovered{}, false
	}
	var b struct {
		IP      string `json:"ip"`
		GwID    string `json:"gwId"`
		Version string `json:"version"`
	}
	if json.Unmarshal(msg.payload, &b) != nil {
		plain, derr := aesECBDecrypt(udpBroadcastKey, msg.payload)
		if derr != nil || json.Unmarshal(plain, &b) != nil {
			return Discovered{}, false
		}
	}
	if b.GwID == "" || b.IP == "" {
		return Discovered{}, false
	}
	return Discovered{GwID: b.GwID, IP: b.IP, Version: b.Version}, true
}
