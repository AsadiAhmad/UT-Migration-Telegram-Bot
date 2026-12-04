// Config/config_reader.js
// read the configs from the config.js

export async function getConfig() {
  let configData;

  // 1. Try to load the file dynamically to catch "File Not Found" errors
  try {
    const module = await import("./config.js");
    configData = module.configData;
  } catch (error) {
    throw new Error(
      "[File Error] Could not find or read 'Config/config.js'. Please make sure the file exists and is readable."
    );
  }

  // 2. Ensure the file actually exported something
  if (!configData) {
    throw new Error(
      "[Code Error] 'Config/config.js' is empty or does not export 'configData'."
    );
  }

  // 3. Dynamic Validation: List all required fields here
  const requiredFields = [
    "channelUsername",
    "channelInviteLink",
    "welcomeMessage"
  ];

  const missingFields = [];

  // Loop through the list and check if any are missing or empty
  for (const field of requiredFields) {
    if (!configData[field]) {
      missingFields.push(field);
    }
  }

  // If the array has items in it, it means something is missing
  if (missingFields.length > 0) {
    throw new Error(
      `[Config Error] The following required fields are missing or empty in config.js: ${missingFields.join(", ")}`
    );
  }

  // 4. Return the clean object
  return {
    channelUsername: configData.channelUsername,
    inviteLink: configData.channelInviteLink,
    welcomeMessage: configData.botWelcomeMessage,
  };
}