<h1 align="center">Pogy – Discord Bot</h1>

<p align="center">
A multipurpose Discord bot: moderation, tickets, reaction roles, applications, alt detector, fun &amp; image commands and an optional web dashboard.<br>
Built on <b>discord.js v14</b> · <b>Node.js 20+</b> · <b>no MongoDB needed</b> (local JSON database).
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.0.5-blue" alt="version">
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?logo=discord&logoColor=white" alt="discord.js">
  <img src="https://img.shields.io/badge/node-%3E%3D20-339933?logo=node.js&logoColor=white" alt="node">
  <img src="https://img.shields.io/badge/license-Apache%202.0-blue" alt="license">
</p>

## Features
- **142 prefix commands** in categories: Moderation, Config, Information, Utility, Fun, Images, Tickets, Applications, Reaction Roles, Alt Detector, Owner
- Slash commands (`/help`, `/ping`)
- Help menu with category dropdown (`$help`, `$help <category>`, `$help <command>`)
- Logging, welcome/leave messages, auto-responses, custom commands, join-to-create voice channels
- Optional web dashboard (Express + EJS)
- Languages: English, Polish, French, Spanish, Arabic
- Serverless database: data is stored as JSON files in `./data`

## Requirements
- Node.js **20 or newer**
- A bot application from the [Discord Developer Portal](https://discord.com/developers/applications)
- In *Bot → Privileged Gateway Intents*, enable **Server Members**, **Message Content** and **Presence**

## Installation
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
```

## Configuration
1. Copy the templates:
   ```bash
   cp config.json.template config.json
   cp .env.template .env
   ```
2. Put your bot token in `.env`:
   ```env
   TOKEN=your-bot-token
   ```
3. Edit `config.json`: add your Discord user ID to `developers`, adjust `prefix` (default `$`), `invite_link`, and optional webhooks. Leave webhooks empty if you don't use them.
4. The dashboard is disabled by default (`"dashboard": "false"`). To use it, set it to `"true"` and fill the dashboard variables in `.env`.

## Run
```bash
npm start        # production
npm run dev      # auto-restart (nodemon)
npm run check    # syntax check of every file
npm run test:db  # test the local database
```

> Run **only one instance** per `data/` folder, and include `data/` in your backups.

## Optional: image commands
`jail`, `pornhubcomment` and `slap` need [canvacord](https://www.npmjs.com/package/canvacord), which is a native module and is not installed by default:
```bash
npm install canvacord --no-save --include=optional
```

## Project structure
```
index.js            entry point
Pogy.js             client
src/commands        prefix commands (by category)
src/events          Discord events
src/slash           slash commands
src/database        local JSON database + schemas
src/dashboard       optional web dashboard
scripts/            dependency repair, syntax check, db test
```

## Changelog
See [CHANGELOG.md](CHANGELOG.md) and [PERBAIKAN.md](PERBAIKAN.md).

## Credits & License
This project is based on the open-source [Pogy](https://github.com/Pogy-Bot/Pogy) bot by Peter Hanania and contributors, updated to discord.js v14 with a local database.

Licensed under the [Apache License 2.0](LICENSE).
