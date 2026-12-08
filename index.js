import { Bot, webhookCallback } from "grammy";
import { checkChannelMembership } from "./Check/check.js";
import { getConfig } from "./Config/config_reader.js";
import { buildJoinMenu, buildActionMenu } from "./Menu/menu.js";

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Bot is running!");
    }

    const config = getConfig();
    const bot = new Bot(env.BOT_TOKEN);

    bot.command("start", async (ctx) => {
      const unjoinedChannels = [];

      for (const channel of config.channels) {
        const result = await checkChannelMembership(ctx, channel.chatId);
        if (result === null) return;   // API error already reported
        if (!result) unjoinedChannels.push(channel);
      }

      if (unjoinedChannels.length > 0) {
        await ctx.reply(
          "Please join the following channel(s), then send /start again.",
          { reply_markup: buildJoinMenu(unjoinedChannels) }
        );
        return;
      }

      // All channels joined — show action menu based on role
      const isAdmin =
        Boolean(env.ADMIN_ID) &&
        ctx.from.username && 
        ctx.from.username.toLowerCase() === env.ADMIN_ID.toLowerCase().replace('@', '');

      await ctx.reply(config.welcomeMessage, {
        reply_markup: buildActionMenu(isAdmin),
      });
    });

    return webhookCallback(bot, "cloudflare-mod")(request);
  },
};
