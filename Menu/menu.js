// Menu/menu.js
export function buildJoinMenu(channels) {
  return {
    inline_keyboard: channels.map(({ name, inviteLink }) => [
      { text: name, url: inviteLink },
    ]),
  };
}

/**
 * Post-join action keyboard.
 * Admins get both buttons in one row; regular users get only Read Positions.
 */
export function buildActionMenu(isAdmin) {
  const row = [{ text: "Read Positions", callback_data: "read_positions" }];
  if (isAdmin) {
    row.push({ text: "Write Positions", callback_data: "write_positions" });
  }
  return { inline_keyboard: [row] };
}
