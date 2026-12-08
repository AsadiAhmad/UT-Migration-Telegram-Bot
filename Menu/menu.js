// Menu/menu.js
export function buildJoinMenu(channels) {
  return {
    inline_keyboard: channels.map(({ name, inviteLink }) => [
      { text: name, url: inviteLink },
    ]),
  };
}
