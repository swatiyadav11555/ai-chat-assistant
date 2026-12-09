// Everything that talks to the Gemini API lives here
const config = require("../config");
const formatHistory = require("../utils/formatHistory");

const SYSTEM_PROMPT =
  "You are a helpful study assistant. Answer in 3 short points or less. If you don't know, say so.";

// Calls Gemini once. Throws an error if it fails.
async function callGemini(message, history) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${config.model}:generateContent`;

  // Stop waiting after 20 seconds
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": config.apiKey,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: formatHistory(message, history),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const error = new Error("Gemini returned status " + response.status);
      error.status = response.status;
      throw error;
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return reply || "Sorry, I could not come up with an answer.";
  } finally {
    clearTimeout(timer);
  }
}

// Retry one time if it was a network problem or a 5xx error from Google
async function getReply(message, history) {
  try {
    return await callGemini(message, history);
  } catch (err) {
    const canRetry = !err.status || err.status >= 500;
    if (!canRetry) throw err;
    console.log("First try failed, retrying once...", err.message);
    return await callGemini(message, history);
  }
}

module.exports = { getReply };
