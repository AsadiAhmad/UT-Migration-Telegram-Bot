import { Bot, webhookCallback } from "grammy";
import { checkChannelMembership } from "./Check/check.js";
import { getConfig } from "./Config/config_reader.js"; // Import the reader

export default {
  async fetch(request, env) {
    const bot = new Bot(env.BOT_TOKEN);

    // 1. Load the config once when the request comes in
    const config = getConfig();

    bot.command("start", async (ctx) => {
      // 2. Pass the variables from the config to your check function
      const isMember = await checkChannelMembership(
        ctx, 
        config.channelUsername, 
        config.inviteLink
      );

      // If they are not a member, stop here.
      if (!isMember) return; 

      // 3. Use the welcome message from your config
      await ctx.reply(config.welcomeMessage);
    });

    if (request.method === "POST") {
      return webhookCallback(bot, "cloudflare-mod")(request);
    }

    return new Response("Bot is running!");
  },
};