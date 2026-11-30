const {
  Client,
  Collection,
  GatewayIntentBits,
  Partials,
  ActivityType,
} = require("discord.js");
const Util = require("./src/structures/Util");
const config = require("./config.json");
const { status } = config;

module.exports = class PogyClient extends Client {
  constructor(options = {}) {
    super({
      partials: [
        Partials.Message,
        Partials.Channel,
        Partials.Reaction,
        Partials.GuildMember,
        Partials.User,
      ],
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers, // privileged
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildExpressions || GatewayIntentBits.GuildEmojisAndStickers,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildPresences, // privileged
        GatewayIntentBits.MessageContent, // privileged (required for prefix commands)
      ],
      allowedMentions: {
        parse: ["roles", "users", "everyone"],
        repliedUser: true,
      },
      presence: {
        status: "online",
        activities: [
          {
            type: ActivityType.Watching,
            name: status || "$help",
          },
        ],
      },
    });

    this.validate(options);
    this.botCommands = new Collection();
    this.botEvents = new Collection();
    this.aliases = new Collection();
    this.mongoose = require("./src/utils/mongoose");
    this.utils = new Util(this);
    this.config = require("./config.json");
  }

  validate(options) {
    if (typeof options !== "object")
      throw new TypeError("Options should be a type of Object.");

    if (!options.prefix)
      throw new Error("You must pass a prefix for the client.");
    if (typeof options.prefix !== "string")
      throw new TypeError("Prefix should be a type of String.");
    this.prefix = options.prefix;
  }

  async start(token) {
    require("./src/utils/prototypes");
    await this.utils.loadCommands();
    await this.utils.loadEvents();
    await this.mongoose.init();
    if (!token) {
      console.error(
        "[Pogy] TOKEN is empty. Set TOKEN in the .env file or in your hosting panel's Environment Variables."
      );
      process.exit(1);
    }
    try {
      await this.login(token);
    } catch (err) {
      console.error(`[Pogy] Failed to log in to Discord: ${err.message}`);
      process.exit(1);
    }
  }
};
