const config = require("../config");
const { getReply } = require("../services/geminiService");

// POST /api/chat  body: { message, history }  ->  { reply }
async function sendMessage(req, res, next) {
  const message = (req.body?.message || "").trim();
  const history = req.body?.history || [];

  if (!message) {
    return res.status(400).json({ error: "Please type a message first." });
  }

  // No key? Still let the app run so the UI can be tested
  if (!config.apiKey) {
    return res.json({ reply: "(demo mode) You said: " + message });
  }

  try {
    const reply = await getReply(message, history);
    res.json({ reply });
  } catch (err) {
    next(err); // handled in middleware/errorHandler.js
  }
}

module.exports = { sendMessage };
