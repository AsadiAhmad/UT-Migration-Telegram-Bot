import { Bot, webhookCallback } from "grammy";

export default {
  async fetch(request, env) {
    // Create a bot instance using the BOT_TOKEN in the environment variable
    const bot = new Bot(env.BOT_TOKEN);

    // Respond to the /start command
    bot.command("start", (ctx) => ctx.reply("Hello! The bot is running successfully."));

    // If it's a POST request (i.e., a message sent from Telegram), hand it over to the bot for processing
    if (request.method === "POST") {
      return webhookCallback(bot, "cloudflare-mod")(request);
    }

    // For other requests (such as accessing in a browser), return a prompt
    return new Response("Bot is running!");
  },
};