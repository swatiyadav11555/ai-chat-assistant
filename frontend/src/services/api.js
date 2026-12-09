import { CHAT_API_URL, GENERIC_ERROR_MESSAGE, SERVER_DOWN_MESSAGE } from "../utils/constants";

// Sends the new message plus the earlier messages and returns the reply text.
// Throws an Error with a message that can be shown to the user.
export async function sendChatMessage(message, history) {
  let res;
  try {
    res = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
    });
  } catch {
    // fetch throws when the server is not reachable at all
    throw new Error(SERVER_DOWN_MESSAGE);
  }

  // If the server sends back something that is not JSON, use an empty object
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || GENERIC_ERROR_MESSAGE);
  }
  return data.reply;
}
