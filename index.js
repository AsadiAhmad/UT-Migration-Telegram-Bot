import { Bot, webhookCallback } from "grammy";
import { checkChannelMembership } from "./Check/check.js";
import { isAdmin } from "./Check/check_admin.js";
import { getConfig } from "./Config/config_reader.js";
import { buildJoinMenu, buildActionMenu } from "./Menu/menu.js";
import { insertPosition } from "./Database/insert_position.js";

const POSITION_FORMAT =
  "University, Country, Degree, Fund, Language, Link";

// Admin user IDs currently in "write positions" mode.
// Keyed by user id so only the admin who pressed the button is captured.
const pendingWriters = new Set();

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
        if (result === null) return;
        if (!result) unjoinedChannels.push(channel);
      }

      if (unjoinedChannels.length > 0) {
        await ctx.reply(
          "Please join the following channel(s), then send /start again.",
          { reply_markup: buildJoinMenu(unjoinedChannels) }
        );
        return;
      }

      await ctx.reply(config.welcomeMessage, {
        reply_markup: buildActionMenu(isAdmin(ctx, env)),
      });
    });

    // Admin presses "Write Positions" -> enter input mode.
    bot.callbackQuery("write_positions", async (ctx) => {
      if (!isAdmin(ctx, env)) {
        return ctx.answerCallbackQuery("Admins only.");
      }

      pendingWriters.add(ctx.from.id);
      await ctx.answerCallbackQuery();
      await ctx.reply(
        `Send the position in this format (6 fields, comma-separated):\n\n${POSITION_FORMAT}`
      );
    });

    // Admin sends the position text.
    bot.on("message:text", async (ctx) => {
      if (!pendingWriters.has(ctx.from.id)) return; // not in write mode
      if (!isAdmin(ctx, env)) {
        pendingWriters.delete(ctx.from.id);
        return;
      }

      // Accept both "a, b, c, ..." on one line and 6 lines ending with commas.
      const raw = ctx.message.text.trim();
      const parts = raw
        .replace(/\n/g, ",")
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      if (parts.length !== 6) {
        await ctx.reply(
          `❌ Incorrect format (got ${parts.length} field(s), expected 6).\n\nPlease resend in this format:\n\n${POSITION_FORMAT}`
        );
        return; // stay in write mode
      }

      const [university, country, degree, fund, language, link] = parts;

      try {
        await insertPosition(env, { university, country, degree, fund, language, link });
      } catch (error) {
        console.error("Insert failed:", error);
        await ctx.reply("⚠️ Could not save to the database. Please try again.", {
          reply_markup: buildActionMenu(true),
        });
        pendingWriters.delete(ctx.from.id);
        return;
      }

      pendingWriters.delete(ctx.from.id);
      await ctx.reply("✅ Position saved.", {
        reply_markup: buildActionMenu(true),
      });
    });

    return webhookCallback(bot, "cloudflare-mod")(request);
  },
};
