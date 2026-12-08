import { Bot, webhookCallback } from "grammy";
import { checkChannelMembership } from "./Check/check.js";
import { getConfig } from "./Config/config_reader.js";
import { buildJoinMenu } from "./Menu/menu.js";

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Bot is running!");
    }

    const config = getConfig();
    const bot = new Bot(env.BOT_TOKEN);

    const joinMenu = buildJoinMenu(config.channels);

    bot.command("start", async (ctx) => {
      for (const channel of config.channels) {
        const isMember = await checkChannelMembership(
          ctx,
          channel.chatId,
          joinMenu
        );

        if (!isMember) return;
      }

      await ctx.reply(config.welcomeMessage);
    });

    return webhookCallback(bot, "cloudflare-mod")(request);
  },
};
