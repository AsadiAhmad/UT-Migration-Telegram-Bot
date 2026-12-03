import { Bot, webhookCallback } from "grammy";
// Import the function we just created
import { checkChannelMembership } from "./Check/check.js";

export default {
  async fetch(request, env) {
    const bot = new Bot(env.BOT_TOKEN);

    // Replace these with your actual channel details
    const myChannel = "@YourChannelUsername"; // e.g., "@MyAwesomeChannel"
    const myInviteLink = "https://t.me/YourChannelUsername";

    bot.command("start", async (ctx) => {
      // 1. Call the function from check.js
      const isMember = await checkChannelMembership(ctx, myChannel, myInviteLink);

      // 2. If they are not a member, stop here. (The check.js file already sent the message)
      if (!isMember) {
        return; 
      }

      // 3. If they ARE a member, show the menu
      await ctx.reply("Welcome back! Here is the menu...");
    });

    if (request.method === "POST") {
      return webhookCallback(bot, "cloudflare-mod")(request);
    }

    return new Response("Bot is running!");
  },
};