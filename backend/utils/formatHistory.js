const config = require("../config");

// Turn our chat history into the format Gemini expects.
// Only the last 6 messages are kept, then the new message is added at the end.
function formatHistory(message, history) {
  const recent = Array.isArray(history) ? history.slice(-config.maxHistory) : [];
  const contents = recent.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: String(m.text || "") }],
  }));
  contents.push({ role: "user", parts: [{ text: message }] });
  return contents;
}

module.exports = formatHistory;
