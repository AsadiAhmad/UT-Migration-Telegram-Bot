// Check/check.js
export async function checkChannelMembership(ctx, channelUsername, joinMenu) {
  let member;

  try {
    member = await ctx.api.getChatMember(channelUsername, ctx.from.id);
  } catch (error) {
    // Log Telegram's description, not the full error or bot token.
    console.error("Error checking membership:", {
      channel: channelUsername,
      errorCode: error?.error_code ?? null,
      description: error?.description ?? "No Telegram API description available",
    });

    await ctx.reply(
      "There was an error checking your subscription. Please try again later."
    );
    return false;
  }

  const isMember =
    member.status === "creator" ||
    member.status === "administrator" ||
    member.status === "member" ||
    (member.status === "restricted" && member.is_member === true);

  if (!isMember) {
    await ctx.reply(
      "Please join both channels, then send /start again.",
      { reply_markup: joinMenu }
    );
    return false;
  }

  return true;
}