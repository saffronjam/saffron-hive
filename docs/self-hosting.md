# Self-hosting

## Docker

Run these commands in the same terminal. The first container prepares SQLite in the `hive-data` volume. The second serves the dashboard on localhost.

```sh
image=ghcr.io/saffronjam/saffron-hive:v2.0.0

docker run --rm \
  -v hive-data:/data \
  -e HIVE_DB_PATH=/data/hive.db \
  "$image" migrate up

docker run -d --name hive \
  -p 127.0.0.1:8080:8080 \
  -v hive-data:/data \
  -e HIVE_DATA_DIR=/data \
  -e HIVE_DB_PATH=/data/hive.db \
  -e HIVE_ALLOWED_ORIGINS=http://localhost:8080 \
  -e HIVE_TRUST_PROXY=false \
  "$image" serve
```

Open [localhost:8080](http://localhost:8080) and [create your account](getting-started.md#create-your-account).
The volume holds your database, bootstrap token and user files. Keep it when you replace the container.

For an upgrade, stop Hive and back up the volume. Run `migrate up` with the target image before starting the server with that same image and volume.

## Network access

Set `HIVE_ALLOWED_ORIGINS` to the address you open in the browser, including the scheme and any nonstandard port.
For example, use `https://hive.example.com` for a dashboard served at that address.
Hive checks this list for live updates and passkey requests. Separate multiple origins with commas and omit trailing slashes.

For [passkeys](getting-started.md#add-a-passkey), use an HTTPS hostname or `http://localhost` with the appropriate port for local development.
Each passkey works on the hostname where you registered it. If you move Hive to a different hostname, sign in with your password and add a passkey there.

If you run an HTTPS reverse proxy on the same host, forward HTTP and WebSocket traffic to `127.0.0.1:8080`.
Set `HIVE_TRUST_PROXY=true` only when the proxy controls the forwarded client IP headers and all requests reach Hive through it.

## MQTT

Use a broker address reachable from the Hive container. Inside that container, `localhost` points to Hive itself.

**Find brokers** browses `_mqtt._tcp.local.` for MQTT over TCP and `_secure-mqtt._tcp.local.` for MQTT over TLS. The broker must advertise the service and multicast must reach the Hive server. Container networking and VLAN boundaries can block mDNS. Manual setup works without discovery.

Selecting a result fills in the advertised port and transport and clears both credential fields. For a `.local` host, Hive shows and saves the advertised IP address. If that address changes, repeat discovery and select the broker again. TLS checks the hostname against a trusted certificate. Scanning and selecting leave the broker untouched. **Check connection** tests the endpoint, and **Save** connects if the integration is enabled.

For MQTT over WebSockets, select **WebSocket (WS)** or **Secure WebSocket (WSS)** manually. Include the WebSocket path if needed, for example `mqtt.example.com:443/mqtt`.

Hive derives its MQTT client ID from the hostname. Set `HIVE_MQTT_CLIENT_ID` if your broker requires a fixed ID.
Give each instance its own ID so one connection cannot displace another.

You can inspect messages using the saved Zigbee2MQTT connection.

```sh
docker exec hive saffron-hive mqttprint 'zigbee2mqtt/#'
```

For a cluster deployment, see the [Kubernetes base](../deploy/kubernetes/README.md).
