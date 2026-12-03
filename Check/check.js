// Check/check.js
export async function checkChannelMembership(ctx, channelUsername, inviteLink) {
  const userId = ctx.from.id;

  try {
    // Ask Telegram if this user is in the channel
    const member = await ctx.api.getChatMember(channelUsername, userId);
    
    // Check the status
    if (member.status === "left" || member.status === "kicked") {
      // User is NOT in the channel
      await ctx.reply(`Please join our channel first to use this bot:\n${inviteLink}`);
      return false; // Return false to indicate they are not a member
    }

    // If they are a member (status is 'member', 'administrator', or 'creator')
    return true;

  } catch (error) {
    console.error("Error checking membership:", error);
    // If there's an error (e.g., bot is not admin in the channel), 
    // we usually let the user pass, or you can return false.
    await ctx.reply("There was an error checking your subscription. Please try again later.");
    return false; 
  }
}