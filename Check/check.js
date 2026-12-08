// Check/check.js
// Returns true/false with no side effects (no reply sent).
export async function isMember(ctx, channelUsername) {
  let member;
  try {
    member = await ctx.api.getChatMember(channelUsername, ctx.from.id);
  } catch (error) {
    console.error("Error checking membership:", {
      channel: channelUsername,
      errorCode: error?.error_code ?? null,
      description: error?.description ?? "No Telegram API description available",
    });
    return false;
  }

  return (
    member.status === "creator" ||
    member.status === "administrator" ||
    member.status === "member" ||
    (member.status === "restricted" && member.is_member === true)
  );
}

// Kept for any single-channel call-sites outside /start.
export async function checkChannelMembership(ctx, channelUsername, joinMenu) {
  const joined = await isMember(ctx, channelUsername);
  if (!joined) {
    await ctx.reply(
      "Please join the required channel(s), then send /start again.",
      { reply_markup: joinMenu }
    );
    return false;
  }
  return true;
}