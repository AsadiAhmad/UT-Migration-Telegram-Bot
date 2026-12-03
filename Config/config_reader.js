// Config/config_reader.js
import { configData } from "./config.js";

export function getConfig() {
  // You can add validation logic here if you want!
  if (!configData.channelUsername) {
    throw new Error("Channel username is missing in config.js");
  }

  // Return a clean object with the properties you need
  return {
    channelUsername: configData.channelUsername,
    inviteLink: configData.channelInviteLink,
    welcomeMessage: configData.botWelcomeMessage
  };
}