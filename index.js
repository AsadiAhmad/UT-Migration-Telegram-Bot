import { Bot, webhookCallback } from "grammy";
import { checkChannelMembership } from "./Check/check.js";
import { getConfig } from "./Config/config_reader.js";

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Bot is running!");
    }

    const config = await getConfig();
    const bot = new Bot(env.BOT_TOKEN);

    bot.command("start", async (ctx) => {
      const isMember = await checkChannelMembership(
        ctx,
        config.channelUsername,
        config.inviteLink
      );

      if (!isMember) return;

      await ctx.reply(config.welcomeMessage);
    });

    return webhookCallback(bot, "cloudflare-mod")(request);
  },
};
