# Changelog

## v0.0.5
- Fixed ticket commands (`ticket`, `add`, `tremove`, reaction tickets): legacy `VIEW_CHANNEL`-style keys in `permissionOverwrites.edit` are now converted for discord.js v14.
- `sendCustom` now works in announcement channels, threads, voice-text channels and DMs (previously `TextChannel` only).
- Welcome/leave embed messages are sent correctly (`{ embeds: [embed] }`).
- `bird`: replaced the dead `shibe.online` API with `some-random-api.com`.
- `isitup`: replaced the discontinued isitup.org API with a direct site check.
- Rate-limit logging moved to `client.rest` `rateLimited` (discord.js v14).
- Remaining Indonesian text translated to English.

## v0.0.4
- All Indonesian text in code, logs, comments and docs translated to English.

## v0.0.3
- Bus error (exit 135) / `Invalid Version` fixes, `scripts/ensure-deps.js` rewritten, `.npmrc` added, canvacord made optional.

## v0.0.2
- Automatic `node_modules` repair on start.

## v0.0.1
- discord.js v13 → v14 with a compatibility layer, MongoDB replaced by a local JSON database, new help menu, new slash handler, default prefix `$`.

See [PERBAIKAN.md](PERBAIKAN.md) for the detailed notes.
