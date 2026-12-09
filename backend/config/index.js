// Reads settings from the .env file in the backend folder
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

module.exports = {
  port: process.env.PORT || 5000,
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  // Only send the last few messages so the request stays small
  maxHistory: 6,
  timeoutMs: 20000,
};
