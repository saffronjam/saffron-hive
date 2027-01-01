# Self-hosting

## Docker

Run these commands in the same terminal. The first container prepares SQLite in the `hive-data` volume. The second serves the dashboard on localhost.

```sh
image=ghcr.io/saffronjam/saffron-hive:v3.0.0
key_dir="${XDG_CONFIG_HOME:-$HOME/.config}/saffron-hive"
mkdir -p "$key_dir"
if [ ! -e "$key_dir/server.env" ]; then
  (umask 077; set -C; printf 'HIVE_SECRET_KEY=%s\n' "$(openssl rand -hex 32)" > "$key_dir/server.env")
fi

docker run --rm \
  --env-file "$key_dir/server.env" \
  -v hive-data:/data \
  -e HIVE_DB_PATH=/data/hive.db \
  "$image" migrate up

docker run -d --name hive \
  -p 127.0.0.1:8080:8080 \
  --env-file "$key_dir/server.env" \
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

## Credentials

`HIVE_SECRET_KEY` is required for `migrate`, `serve` and `mqttprint`. Generate 32 random bytes as 64 hex digits once per database.
Back up the key separately and restore it with the database. A different key prevents startup.
Migration 125 encrypts saved integration credentials, Tuya device keys and the JWT signing secret with AES-256-GCM.
It preserves sessions. Allow space for SQLite to compact the database. For a downgrade across this migration, restore the pre-upgrade backup.
Protect earlier backups as plaintext. Other database content, including device history, remains readable.

Set any of these variables on the server to manage that field outside Hive.

| Variable | Integration field |
|---|---|
| `HIVE_MQTT_PASSWORD` | Zigbee2MQTT broker password |
| `HIVE_TUYA_ACCESS_SECRET` | Tuya access secret |
| `HIVE_DREAME_PASSWORD` | Dreame app password |
| `HIVE_CLAUDE_TOKEN` | Claude setup token |

A variable locks the field even when empty. Configure and enable the integration in Hive.
Editing other settings preserves its encrypted fallback. Delete an integration to remove its saved configuration.
Environment values stay with the deployment. Remove a variable and recreate the container to use the saved value or enter one in Hive.
Only grant administrative access to trusted users. They can choose a broker during initial setup.
An existing broker endpoint stays locked while its password is managed by the environment.

## Network access

Set `HIVE_ALLOWED_ORIGINS` to the address you open in the browser, including the scheme and any nonstandard port.
For example, use `https://hive.example.com` for a dashboard served at that address.
Hive checks this list for live updates and passkey requests. Separate multiple origins with commas and omit trailing slashes.

For [passkeys](getting-started.md#add-a-passkey), use an HTTPS hostname or `http://localhost` with the appropriate port for local development.
Each passkey works on the hostname where you registered it. If you move Hive to a different hostname, sign in with your password and add a passkey there.

If you run an HTTPS reverse proxy on the same host, forward HTTP and WebSocket traffic to `127.0.0.1:8080`.
Set `HIVE_TRUST_PROXY=true` only when the proxy controls the forwarded client IP headers and all requests reach Hive through it.

## Connection recovery

Open **System → Integrations** to see connection status and failure details. **Waiting to retry** means Hive will try again automatically. The delay starts around two seconds and doubles with some random variation up to one minute. A service can request a longer wait. **Retry now** skips the local delay when the service allows it.

**Failed** means automatic retries are paused. Check the credentials, certificate or cloud subscription. Save corrected settings or select **Retry now** after fixing the service. Disabling or deleting the integration cancels its pending attempt. Connection recovery never replays device commands.

**Local only** means Hive can reach Tuya devices on the LAN but cannot sync with Tuya Cloud. Hive restores saved device keys and addresses at startup and listens for address changes. Keep Hive on the same network as the devices so it can receive their broadcasts. Cloud access is needed to discover new devices and refresh keys after re-pairing.

If the Tuya plan expires, open [Tuya Cloud Services](https://platform.tuya.com/cloud/products?productTabs=opened&productType=all) and check **IoT Core**. Once access is restored, select **Retry now** in Hive.

## MQTT

Use an MQTT 3.1.1 broker reachable from the Hive container. Inside that container, `localhost` points to Hive itself.

**Find brokers** browses `_mqtt._tcp.local.` for MQTT over TCP and `_secure-mqtt._tcp.local.` for MQTT over TLS. The broker must advertise the service and multicast must reach the Hive server. Container networking and VLAN boundaries can block mDNS. Manual setup works without discovery.

Selecting a result fills in the advertised port and transport and clears both credential fields. For a `.local` host, Hive shows and saves the advertised IP address. If that address changes, repeat discovery and select the broker again. TLS checks the hostname against a trusted certificate. Scanning and selecting leave the broker untouched. **Test connection** tests the endpoint, and **Save** connects if the integration is enabled.

For MQTT over WebSockets, select **WebSocket (WS)** or **Secure WebSocket (WSS)** manually. Include the WebSocket path if needed, for example `mqtt.example.com:443/mqtt`.

When Hive is waiting for Zigbee2MQTT, the broker has accepted the subscriptions. Check that Zigbee2MQTT is running and publishing its online state to `zigbee2mqtt/bridge/state`.

Hive derives its MQTT client ID from the hostname. Set `HIVE_MQTT_CLIENT_ID` if your broker requires a fixed ID.
Give each instance its own ID so one connection cannot displace another.

You can inspect messages using the saved Zigbee2MQTT connection.

```sh
docker exec hive saffron-hive mqttprint 'zigbee2mqtt/#'
```

For a cluster deployment, see the [Kubernetes base](../deploy/kubernetes/README.md).
