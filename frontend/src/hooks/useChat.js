import { useState } from "react";
import { sendChatMessage } from "../services/api";
import { WELCOME_MESSAGE } from "../utils/constants";

// Keeps the chat messages, the loading flag and the error message
export function useChat() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(input) {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages = [...messages, { role: "user", text }];
    setMessages(newMessages);
    setError("");
    setLoading(true);

    try {
      // history = everything before the new message
      const reply = await sendChatMessage(text, messages);
      setMessages([...newMessages, { role: "assistant", text: reply }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return { messages, loading, error, sendMessage };
}
