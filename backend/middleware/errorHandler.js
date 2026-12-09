// Last stop for any error, so the frontend always gets { error } as JSON
function errorHandler(err, req, res, next) {
  // The request body was not valid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body is not valid JSON." });
  }

  console.error("Gemini error:", err.message);
  // 503 if Google is busy/down or we timed out, 500 for anything else
  if (err.name === "AbortError" || err.status >= 500) {
    return res
      .status(503)
      .json({ error: "The AI service is busy right now. Please try again in a moment." });
  }
  res.status(500).json({ error: "Something went wrong. Please try again." });
}

module.exports = errorHandler;
