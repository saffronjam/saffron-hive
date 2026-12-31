<p align="center"><img src="resources/icon.svg" width="112" alt="Hive"></p>
<h1 align="center">Hive</h1>
<p align="center">A self-hosted dashboard for your lights, sensors and home automations.</p>

![Hive on mobile with the room overview on the left and the Devices tab on the right](docs/images/mobile.png)

![Hive on desktop with Cleaning in the sidebar and the Golden hour scene active in the living room](docs/images/hero.png)

## Install

[Start Hive with Docker](docs/self-hosting.md#docker) and open [localhost:8080](http://localhost:8080).

- **First sign-in** — Enter the bootstrap token from `docker exec hive cat /data/bootstrap.token` to create your admin account.
- **Devices** — Open **System → Integrations** and connect Zigbee2MQTT, Tuya or Dreame.
- **Rooms** — Add lights and sensors to a room to see its controls and readings together.

[Getting started](docs/getting-started.md) · [Self-hosting](docs/self-hosting.md) · [Kubernetes](deploy/kubernetes/README.md) · [Build from source](docs/development.md)
