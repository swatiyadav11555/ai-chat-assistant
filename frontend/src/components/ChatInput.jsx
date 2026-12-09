import { useState } from "react";
import "../styles/ChatInput.css";

function ChatInput({ onSend, disabled }) {
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim() || disabled) return;
    onSend(input);
    setInput("");
  }

  // Enter sends, Shift+Enter does not
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="input-row">
      <input
        type="text"
        placeholder="Type your question..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
      <button onClick={handleSend} disabled={disabled || !input.trim()}>
        Send
      </button>
    </div>
  );
}

export default ChatInput;
