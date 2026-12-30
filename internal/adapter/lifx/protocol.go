// Package lifx implements local lighting over the LIFX LAN protocol.
package lifx

import (
	"context"
	"encoding/binary"
	"errors"
	"fmt"
	"math"
	"math/rand/v2"
	"net"
	"net/netip"
	"time"

	"github.com/libp2p/zeroconf/v2"
	"github.com/saffronjam/saffron-hive/internal/device"
)

var le = binary.LittleEndian

const port = 56700

type endpoint struct {
	address netip.AddrPort
	serial  [6]byte
}

func packet(kind uint16, target [6]byte, payload []byte, ack bool) []byte {
	b := make([]byte, 36+len(payload))
	le.PutUint16(b, uint16(len(b)))
	le.PutUint16(b[2:], 0x1400)
	if target == [6]byte{} {
		b[3] |= 0x20
	}
	le.PutUint32(b[4:], rand.Uint32()|2)
	copy(b[8:14], target[:])
	if ack {
		b[22] = 2
	}
	b[23] = byte(rand.Uint32())
	le.PutUint16(b[32:], kind)
	copy(b[36:], payload)
	return b
}

func receive(ctx context.Context, c *net.UDPConn, req []byte, timeout time.Duration, handle func(endpoint, uint16, []byte) bool) error {
	deadline := time.Now().Add(timeout)
	if d, ok := ctx.Deadline(); ok && d.Before(deadline) {
		deadline = d
	}
	if err := c.SetReadDeadline(deadline); err != nil {
		return err
	}
	var buf [1500]byte
	for ctx.Err() == nil {
		n, addr, err := c.ReadFromUDPAddrPort(buf[:])
		if err != nil {
			return err
		}
		if n < 36 || int(le.Uint16(buf[:])) != n || le.Uint32(buf[4:]) != le.Uint32(req[4:]) || buf[23] != req[23] {
			continue
		}
		ep := endpoint{netip.AddrPortFrom(addr.Addr().Unmap(), addr.Port()), [6]byte(buf[8:14])}
		if ep.serial == [6]byte{} || req[3]&0x20 == 0 && ep.serial != [6]byte(req[8:14]) {
			continue
		}
		if handle(ep, le.Uint16(buf[32:]), buf[36:n]) {
			return nil
		}
	}
	return ctx.Err()
}

func (e endpoint) exchange(ctx context.Context, kind, reply uint16, payload []byte, read func(uint16, []byte) bool) error {
	c, err := net.DialUDP("udp4", nil, net.UDPAddrFromAddrPort(e.address))
	if err != nil {
		return err
	}
	defer func() { _ = c.Close() }()
	req := packet(kind, e.serial, payload, reply == 45)
	for range 2 {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		if _, err = c.Write(req); err != nil {
			return err
		}
		err = receive(ctx, c, req, 550*time.Millisecond, func(_ endpoint, t uint16, p []byte) bool {
			if t != reply && !(reply == 506 && t == 503) {
				return false
			}
			return read == nil || read(t, p)
		})
		if err == nil {
			return nil
		}
	}
	return fmt.Errorf("LIFX packet %d: %w", kind, err)
}

func (e endpoint) get(ctx context.Context, kind, reply uint16, minLen int) ([]byte, error) {
	var b []byte
	err := e.exchange(ctx, kind, reply, nil, func(_ uint16, p []byte) bool {
		if len(p) < minLen {
			return false
		}
		b = append([]byte(nil), p...)
		return true
	})
	return b, err
}

func discover(ctx context.Context, hints []string) ([]endpoint, error) {
	scan, cancel := context.WithTimeout(ctx, 1500*time.Millisecond)
	defer cancel()
	c, err := net.ListenUDP("udp4", nil)
	if err != nil {
		return nil, err
	}
	defer func() { _ = c.Close() }()
	b := packet(2, [6]byte{}, nil, false)
	send := func(addr netip.Addr) { _, _ = c.WriteToUDPAddrPort(b, netip.AddrPortFrom(addr, port)) }
	send(netip.MustParseAddr("255.255.255.255"))
	for _, h := range hints {
		if addr, err := netip.ParseAddr(h); err == nil && addr.IsPrivate() {
			send(addr)
		}
	}
	entries := make(chan *zeroconf.ServiceEntry)
	go func() {
		_ = zeroconf.Browse(scan, "_lifx._udp", "local", entries, zeroconf.SelectIPTraffic(zeroconf.IPv4))
	}()
	go func() {
		for {
			select {
			case <-scan.Done():
				return
			case entry, ok := <-entries:
				if !ok {
					return
				}
				if entry == nil {
					continue
				}
				for _, ip := range entry.AddrIPv4 {
					if v, ok := netip.AddrFromSlice(ip); ok && v.IsPrivate() {
						send(v.Unmap())
					}
				}
			}
		}
	}()
	found := map[[6]byte]endpoint{}
	err = receive(scan, c, b, 1500*time.Millisecond, func(e endpoint, t uint16, p []byte) bool {
		if t == 3 && len(p) >= 5 && p[0] == 1 && le.Uint32(p[1:]) == port && e.address.Addr().IsPrivate() {
			e.address = netip.AddrPortFrom(e.address.Addr(), port)
			found[e.serial] = e
		}
		return false
	})
	var timeout net.Error
	if err != nil && !(errors.As(err, &timeout) && timeout.Timeout()) && !errors.Is(err, context.DeadlineExceeded) {
		return nil, err
	}
	var result []endpoint
	for _, e := range found {
		result = append(result, e)
	}
	return result, ctx.Err()
}

func decode(b []byte) device.Zone {
	return device.Zone{Hue: float64(le.Uint16(b)) * 360 / 65535, Saturation: float64(le.Uint16(b[2:])) / 65535, Brightness: float64(le.Uint16(b[4:])) / 65535, Kelvin: int(le.Uint16(b[6:]))}
}

func encode(b []byte, z device.Zone) {
	le.PutUint16(b, uint16(math.Round(z.Hue*65535/360)))
	le.PutUint16(b[2:], uint16(math.Round(z.Saturation*65535)))
	le.PutUint16(b[4:], uint16(math.Round(z.Brightness*65535)))
	le.PutUint16(b[6:], uint16(z.Kelvin))
}

func (e endpoint) zones(ctx context.Context, extended bool) (device.ZoneFrame, error) {
	kind, reply, payload := uint16(502), uint16(506), []byte{0, 255}
	if extended {
		kind, reply, payload = 511, 512, nil
	}
	var zones device.ZoneFrame
	var seen []bool
	received := 0
	err := e.exchange(ctx, kind, reply, payload, func(t uint16, p []byte) bool {
		if len(p) < 10 {
			return false
		}
		total, start, count, offset := int(p[0]), int(p[1]), 8, 2
		if t == 503 {
			count = 1
		}
		if extended {
			total, start, count, offset = int(le.Uint16(p)), int(le.Uint16(p[2:])), int(p[4]), 5
		}
		count = min(count, total-start)
		if total < 1 || count < 1 || count > 82 || len(p) < offset+8*count {
			return false
		}
		if zones == nil {
			zones = make(device.ZoneFrame, total)
			seen = make([]bool, total)
		}
		if len(zones) != total {
			return false
		}
		for i := range count {
			zones[start+i] = decode(p[offset+8*i:])
			if !seen[start+i] {
				received++
				seen[start+i] = true
			}
		}
		return received == total
	})
	if err != nil {
		return nil, err
	}
	return zones, zones.Validate()
}

func (e endpoint) setZones(ctx context.Context, zones device.ZoneFrame, extended bool, ms uint32) error {
	if err := zones.Validate(); err != nil {
		return err
	}
	if !extended && len(zones) > 256 {
		return errors.New("strip exceeds legacy zone limit")
	}
	for start := 0; start < len(zones); {
		end := min(start+82, len(zones))
		kind := uint16(510)
		p := make([]byte, 664)
		if extended {
			le.PutUint32(p, ms)
			if end == len(zones) {
				p[4] = 1
			}
			le.PutUint16(p[5:], uint16(start))
			p[7] = byte(end - start)
			for i, z := range zones[start:end] {
				encode(p[8+i*8:], z)
			}
		} else {
			end = start + 1
			for end < len(zones) && zones[start] == zones[end] {
				end++
			}
			kind = 501
			p = p[:15]
			p[0] = byte(start)
			p[1] = byte(end - 1)
			encode(p[2:], zones[start])
			le.PutUint32(p[10:], ms)
			if end == len(zones) {
				p[14] = 1
			}
		}
		if err := e.exchange(ctx, kind, 45, p, nil); err != nil {
			return err
		}
		start = end
	}
	return nil
}
