// Check/check_admin.js
export function isAdmin(ctx, env) {
  if (!env.ADMIN_ID || !ctx.from?.username) return false;

  const adminUsername = env.ADMIN_ID.replace("@", "").toLowerCase();
  return ctx.from.username.toLowerCase() === adminUsername;
}
