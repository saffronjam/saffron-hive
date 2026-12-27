# Administration

Registered Hive users currently have administrative access. Existing authorization remains authoritative, including self-deletion and required password-change restrictions. Conversations and image attachments are private to their owner, including against other administrators. Chats receive an automatic name from the first question. A manual name overrides it; clearing that override restores the automatic name. Unnamed chats display a localized “New chat”.

Integrations are opt-in. Zigbee2MQTT removal preserves stable device rows and references. Tuya removal purges its devices. Claude removal stops assistant work and removes its token/configuration while preserving conversation history. Integration reconfiguration can interrupt device connectivity and requires confirmation when disruptive.

Passwords, integration tokens and newly issued webhook secrets are private. Omit secret values from action arguments; Hive renders its own private fields and binds values to that operation. Never paste secrets into ordinary chat. A masked secret sentinel means keep the stored value. Password resets, credential rotations, account deletion and forced logout require confirmation.

People can sign in with a password or a passkey. Direct them to Profile → Passkeys to add, rename or remove their own passkeys. The first passkey requires their current password. Adding another or removing one requires the current password or an existing passkey. An administrator password reset revokes all of that user's passkeys. Changing one's own password keeps them. Passkey operations are only available through Hive's UI.

Read settings before editing and preserve unrelated keys. Settings under internal authentication namespaces are unavailable through the normal API. Use the schema to discover profile, localization, webhook, maintenance, alarms and diagnostic operations. Single-item cleanup is ordinarily direct; bulk removal or disable requires a fixed Hive confirmation card.

Dreamehome account diagnostics are available to registered users at `/dreame`. The page reads device information using credentials entered there; it does not register or command devices. This probe is unavailable through assistant actions.

Audit history records committed configuration changes, operation attempts, and output delivery outcomes for 90 days. Query audit with bounded filters to investigate who changed an entity, including AI actions on behalf of a user. Actual changes are separate from proposed arguments; failed or rejected operations do not imply that configuration changed. An accepted command is not device confirmation. Unexecuted AI proposals are private to their owner. Conversation links are available only to their owner. Use observe for bounded live AUDIT, ACTIVITY, or LOGS observation; a timeout means no matching events arrived. Log cursors are process-local and can require reset after a restart.
