// Check/check.js
export async function checkChannelMembership(ctx, channelUsername, inviteLink) {
  const userId = ctx.from.id;

  try {
    const member = await ctx.api.getChatMember(channelUsername, userId);
    
    if (member.status === "left" || member.status === "kicked") {
      await ctx.reply(`Please join our channel first to use this bot:\n${inviteLink}`);
      return false; 
    }

    return true;

  } catch (error) {
    console.error("Error checking membership:", error);
    await ctx.reply("There was an error checking your subscription. Please try again later.");
    return false; 
  }
}