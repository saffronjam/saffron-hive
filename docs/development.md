# Build from source

Install Go 1.26.1 or later, [Bun](https://bun.sh/) 1.5.0 and [Just](https://just.systems/).
Run these commands from the repository root.

## Run locally

```sh
just deps
mkdir -p tmp/dev
```

For a fresh checkout, create `.env` with these settings. The development server reads this file before running migrations and starting the API.

```sh
HIVE_DATA_DIR=tmp/dev
HIVE_DB_PATH=tmp/dev/hive.db
HIVE_ALLOWED_ORIGINS=http://localhost:5173
HIVE_TRUST_PROXY=false
```

Run `just dev` and open [localhost:5173](http://localhost:5173). Vite proxies API requests to Hive on port 8080.
The Go development recipes use `HIVE_SECRET_KEY` when supplied. Otherwise `scripts/with-dev-env` generates a private key with OpenSSL and reuses it at `$XDG_CONFIG_HOME/saffron-hive/dev.key` (default `$HOME/.config/saffron-hive/dev.key`). Keep this file when moving your development database.
Use the bootstrap token in `tmp/dev/bootstrap.token` to [set up your home](getting-started.md).
Press Ctrl+C to stop both servers.

## Commands

| Command | Purpose |
| --- | --- |
| `go build ./cmd/saffron-hive` | Build the CLI and API server with a development dashboard link. |
| `just format` · `just lint` | Format or lint Go and frontend sources. |
| `cd web && bun run test` | Run Bun unit tests with Svelte browser imports and isolated workers. |
| `just web` · `just api` | Run either development server separately. |
| `just migrate-up` | Apply pending migrations before running the API separately. |
| `just sqlc gqlgen codegen` | Regenerate SQLite queries, Go GraphQL bindings and frontend types. |
| `just mqttprint 'zigbee2mqtt/#'` | Watch broker traffic with the development database's Zigbee2MQTT credentials. |
| `just prepare-for-commit` | Check generated files, format, lint, type-check and run unit tests. |
| `just e2e` | Run the Go and browser suites with a container runtime and Chrome. |
| `just package` | Build a container image with the dashboard embedded in the Go binary. |

## README images

With Google Chrome installed, run `just readme` to regenerate the [mobile pair](images/mobile.png) and [desktop hero](images/hero.png).
The [capture script](../web/scripts/capture-readme.mjs) opens the built dashboard in Playwright with fictional devices, rooms and scenes.
It captures the mobile dashboard and **Devices** tab side by side, then opens **Living room** on desktop.
The padding and rounded corners are transparent so the images blend into the page.

[MIT license](../LICENSE)
