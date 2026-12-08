// Menu/menu.js
export function buildJoinMenu(channels) {
  return {
    inline_keyboard: channels.map(({ name, inviteLink }) => [
      { text: name, url: inviteLink },
    ]),
  };
}

export function buildActionMenu(isAdmin) {
  const readButton = { text: "📖 Read Positions", callback_data: "read_positions" };

  if (!isAdmin) {
    return { inline_keyboard: [[readButton]] };
  }

  return {
    inline_keyboard: [
      [readButton, { text: "✏️ Write Positions", callback_data: "write_positions" }],
    ],
  };
}
