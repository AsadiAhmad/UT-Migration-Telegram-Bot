// Menu/menu.js
export function buildJoinMenu(channels) {
  return {
    inline_keyboard: channels.map(({ chatId, inviteLink }) => [
      { text: `Join ${chatId}`, url: inviteLink },
    ]),
  };
}
