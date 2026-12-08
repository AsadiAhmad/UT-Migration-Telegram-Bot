import { configData } from "./config.js";

function readChannel({ link, name }) {
  const inviteLink = link.trim();
  const match = /^https:\/\/t\.me\/([A-Za-z0-9_]+)\/?$/.exec(inviteLink);

  if (!match) {
    throw new Error(`Invalid public channel link: ${inviteLink}`);
  }

  if (typeof name !== "string" || !name.trim()) {
    throw new Error(`Missing button name for channel: ${inviteLink}`);
  }

  return { chatId: `@${match[1]}`, inviteLink, name };
}

export function getConfig() {
  const { channels, welcomeMessage } = configData;

  if (!Array.isArray(channels) || channels.length === 0) {
    throw new Error("Add at least one channel to Config/config.js.");
  }

  if (typeof welcomeMessage !== "string" || !welcomeMessage.trim()) {
    throw new Error("Add a welcomeMessage to Config/config.js.");
  }

  return { channels: channels.map(readChannel), welcomeMessage };
}
