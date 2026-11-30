// Make sure node_modules is healthy first (auto-repairs it if broken).
require("./scripts/ensure-deps")();

require("dotenv").config();

// Must be loaded first: patches discord.js v14 to stay compatible with the legacy code.
require("./src/utils/compat");
require("./src/utils/prototypes");

const PogyClient = require("./Pogy");
const config = require("./config.json");
const logger = require("./src/utils/logger");
const Pogy = new PogyClient(config);

const color = require("./src/data/colors");
Pogy.color = color;

const emoji = require("./src/data/emoji");
Pogy.emoji = emoji;

let client = Pogy;
const jointocreate = require("./src/structures/jointocreate");
jointocreate(client);

Pogy.react = new Map();
Pogy.fetchforguild = new Map();

Pogy.start(process.env.TOKEN);

const msg = (e) => (e && e.message) || String(e);

process.on("unhandledRejection", (reason, p) => {
  logger.info(`[unhandledRejection] ${msg(reason)}`, { label: "ERROR" });
  console.log(reason, p);
});

process.on("uncaughtException", (err, origin) => {
  logger.info(`[uncaughtException] ${msg(err)}`, { label: "ERROR" });
  console.log(err, origin);
});

process.on("uncaughtExceptionMonitor", (err, origin) => {
  logger.info(`[uncaughtExceptionMonitor] ${msg(err)}`, { label: "ERROR" });
  console.log(err, origin);
});
