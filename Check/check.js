// Check/check.js
// Returns true/false/null with no side effects (no reply sent).
export async function checkChannelMembership(ctx, channelUsername) {
  let member;

  try {
    member = await ctx.api.getChatMember(channelUsername, ctx.from.id);
  } catch (error) {
    console.error("Error checking membership:", {
      channel: channelUsername,
      errorCode: error?.error_code ?? null,
      description: error?.description ?? "No Telegram API description available",
    });
    await ctx.reply(
      "There was an error checking your subscription. Please try again later."
    );
    return null; // null = API error (already replied)
  }

  return (
    member.status === "creator" ||
    member.status === "administrator" ||
    member.status === "member" ||
    (member.status === "restricted" && member.is_member === true)
  );
}
