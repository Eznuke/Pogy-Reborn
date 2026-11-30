# Pogy – Fix & Update Notes

## Why the bot could not come online (original problems)
1. `config.json` was missing (git-ignored) → `Cannot find module './config.json'`.
2. MongoDB unavailable / paid, so the bot could not reach a database.
3. Empty webhooks crashed the bot: about 22 `new WebhookClient({url: ""})` calls ran at startup.
4. Native `canvas` failed to build on the host → crash while loading image commands.
5. Outdated libraries: discord.js v13 (EOL), Mongoose 5, `discord-slash-command-handler`, `request`, `snekfetch`, `tiktok-scraper`, etc.
6. No `MessageContent` intent → prefix commands could not be read.
7. A single broken command/event took the whole bot down.

## What was changed
- `config.json` created (safe defaults: dashboard & maintenance `"false"`).
- `src/utils/webhook.js`: empty/invalid webhook → no crash.
- **discord.js v13 → v14** with a compatibility layer (`src/utils/compat.js`) so legacy code keeps working.
- **MongoDB removed.** Replaced by a serverless local database (`src/database/lite/`): data is stored as JSON files in `data/`. Tested with `npm run test:db`.
- New slash handler (`src/structures/slashHandler.js`).
- `request`/`snekfetch`/`tiktok-scraper`/`canvas` removed; HTTP uses Node's built-in `fetch` (`src/utils/http.js`). `canvacord` is **optional**.
- Command/event loader is fault tolerant (a broken command is skipped and logged).
- `npm run check` = syntax check of every file.

## What YOU must do
1. Set **`TOKEN`** (hosting panel Environment Variables or a `.env` file).
2. Discord Developer Portal → Bot → enable **Privileged Gateway Intents**: *Server Members*, *Message Content*, *Presence*.
3. The `data/` folder is created automatically. **Do not delete it** and include it in backups (it is the bot's whole database).
4. Upload everything, let the host run `npm install`, start file: `index.js`.

## Changelog
### v0.0.5 – Broken commands fixed
- **Ticket commands** (`ticket`, `add`, `tremove`, reaction-ticket): `permissionOverwrites.edit(x, { VIEW_CHANNEL: true })` used legacy SCREAMING_SNAKE keys, which discord.js v14 silently ignores, so ticket channels got no permissions. `compat.js` now converts those keys (`ViewChannel`, `SendMessages`, ...).
- **`sendCustom`** was only defined on `TextChannel`, so every command failed in announcement channels, threads, voice-text channels and DMs. It is now defined on all text-capable channel classes (`src/utils/prototypes.js`).
- **Welcome/leave embed messages**: `greetChannel.send(embed)` (v13 style) now sends `{ embeds: [embed] }` (`guildMemberRemove.js`).
- **`bird`**: `shibe.online` is dead -> `some-random-api.com`.
- **`isitup`**: the isitup.org JSON API was discontinued -> the site is now checked directly (status code + response time), with URL validation.
- **Rate-limit logging**: the v14 client no longer emits `rateLimit`; the event now listens to `client.rest` `rateLimited` (`events/rateLimit.js`, mapped in `Util.js`).
- Leftover Indonesian log text ("Error di event") translated.
- Version bumped to 0.0.5 (`package.json`; shown in the ready log).
- Known: `impostor` / `notimposter` depend on the third-party VACEFron API; if it is down they show "An API Error has occured".

### v0.0.4
- All Indonesian text in the code, logs, comments and docs translated to English.

### v0.0.3 – Bus error (exit 135) & Invalid Version
- `scripts/ensure-deps.js` rewritten: removes leftover `core.*` crash files, shows free disk space, detects corrupt packages in `node_modules` (cause of `Invalid Version`), checks `discord.js` in a separate process (so SIGBUS cannot kill the bot), and reinstalls `node_modules` from scratch when needed.
- New `.npmrc`: `omit=optional` (native canvacord is not installed), `package-lock=false`, no audit/fund.
- `slap`: canvacord loaded on demand, `AttachmentBuilder` fixed.
- Without canvacord, `jail`, `pornhubcomment` and `slap` show a "requires canvacord" message.

### v0.0.2 – Automatic node_modules repair
- `index.js` runs `scripts/ensure-deps.js` first. `undici` added explicitly to `package.json`.

### v0.0.1
- Default prefix is now `$` (status `$help`).
- Support server link: https://discord.gg/VhWpAvDsGE.
- New help menu: one embed + category dropdown + Support/Invite buttons. `$help <category>` (e.g. `mod`, `rr`, `apps`) and `$help <command>` still work. Slash `/help` updated.
- Legacy fixes: raw embed colors (`"#a7d6fd"`, `"BLURPLE"`) are converted automatically; `unban` uses `guild.bans.fetch()`; `packages/logs` uses `setTimeout` instead of `delete({ timeout })`; `meme`/`reddit` use `meme-api.com`; `birdfact` → `some-random-api.com`; `dogfact` → `dogapi.dog`; `joke` → `v2.jokeapi.dev`; `yomama` uses a local list; `catfact`, `define`, `isitup`, `joke`, `dogfact` no longer error when their API is down.

## About the local database
- Suited for a single-process bot with small–medium data (thousands of servers). All data is loaded in memory; disk writes are delayed ~0.25 s and flushed on shutdown.
- Run **only one instance** of the bot per `data/` folder.
- A corrupt file is moved to `*.corrupt-<time>` and the collection starts empty (no crash).
- Want MongoDB again later? Switch `require("…/database/lite")` in the schema files back to `mongoose`.
