import { Bot, webhookCallback } from "grammy";
import { isMember } from "./Check/check.js";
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
      const unjoined = [];
      for (const channel of config.channels) {
        if (!(await isMember(ctx, channel.chatId))) {
          unjoined.push(channel);
        }
      }

      if (unjoined.length > 0) {
        await ctx.reply(
          "Please join the following channel(s), then send /start again.",
          { reply_markup: buildJoinMenu(unjoined) }
        );
        return;
      }

      await ctx.reply(config.welcomeMessage);
    });

    return webhookCallback(bot, "cloudflare-mod")(request);
  },
};
