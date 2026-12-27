# Getting started

Hive serves the dashboard and GraphQL API from one Go binary and stores your home in SQLite.
Start with [Docker](self-hosting.md#docker) or [run from source](development.md).

## Create your account

Open the dashboard. On first launch, Hive asks for your name, username, password and the bootstrap token from the server log.
With Docker, run `docker logs hive` or read the token with `docker exec hive cat /data/bootstrap.token`.

## Add a passkey

Open **Profile → Passkeys → Add passkey**. Give it a name if you like, confirm your current password and follow your device’s prompts.
Next time, select **Sign in with Passkey** and choose your account. You can also keep signing in with your username and password.

In **Profile**, you can rename a passkey or clear its name. To add another passkey or remove one, confirm with your password or an existing passkey.
Removing a passkey revokes its access to Hive. You can delete the saved copy from your password manager separately.

Changing your own password keeps your passkeys. A password reset from **Users** removes them all and signs you out everywhere.

## Connect devices

Open **System → Integrations → Add integration**. Choose the provider for your devices.

- **Zigbee2MQTT** — Select **Find brokers** to search the Hive server’s network, or enter a broker address such as `mqtt.example.com:1883` and choose the transport. Pick the broker that Zigbee2MQTT publishes to and verify its address and transport. Enter any required credentials, then select **Check connection** or **Save**.
- **Tuya** — Link your Tuya app account to a Tuya cloud project. Enter the project's access ID, secret and region in Hive.
- **Dreame** — Enter your Dreamehome credentials and select the same cloud server as the app. Open **Cleaning** to control your vacuum.

Enable the integration and save it. Open **Devices** to check what Hive discovered.

## Set up a room

In **Rooms**, create a room called **Living room**. Add a lamp and a temperature sensor, then select **Living room** on the dashboard.
The lamp gets a switch and, if it supports dimming, a brightness slider. The temperature reading comes from the sensor.

Add a second lamp to control both together with the room slider. Each lamp still has its own controls.

## Save the lighting as a scene

1. Set the lights to the colors and brightness you want on the dashboard.
2. In **Scenes**, choose **Create scene → Individual lights**.
3. Add **Living room** as a target and continue to the editor.
4. Choose **Live → Capture all**. Continue, name the scene **Golden hour** and save it.
5. Change the brightness, then choose **Golden hour** on the room dashboard to recall the saved lighting.

To run the scene each evening, create an automation with a **Schedule** trigger. Connect it to an **Activate scene** action, choose **Golden hour**, then save and enable the automation.
