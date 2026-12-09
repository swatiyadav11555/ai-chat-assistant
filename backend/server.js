// Express server for the AI Chat Assistant.
// The frontend sends { message, history } to POST /api/chat
// and we send back { reply } from Google Gemini.

const express = require("express");
const cors = require("cors");

const config = require("./config");
const chatRoutes = require("./routes/chat");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRoutes);

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
  if (!config.apiKey) console.log("No GEMINI_API_KEY found, running in demo mode.");
});
