// Config/config_reader.js
// read the configs from the config.js

export async function getConfig() {
  const { configData } = await import("./config.js");

  const requiredFields = [
    "channelUsername",
    "channelInviteLink",
    "welcomeMessage",
  ];

  for (const field of requiredFields) {
    const value = configData?.[field];

    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(
        `[Config Error] Missing or empty field in Config/config.js: ${field}`
      );
    }
  }

  return {
    channelUsername: configData.channelUsername,
    inviteLink: configData.channelInviteLink,
    welcomeMessage: configData.welcomeMessage,
  };
}
