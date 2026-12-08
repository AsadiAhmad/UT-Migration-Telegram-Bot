// Check/check_admin.js
export function isAdmin(ctx, env) {
  if (!env.ADMIN_ID || !ctx.from?.username) return false;
  return ctx.from.username.toLowerCase() === env.ADMIN_ID.replace("@", "").toLowerCase();
}
