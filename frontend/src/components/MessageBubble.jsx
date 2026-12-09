// One chat bubble. role is "user" or "assistant" (used as a CSS class)
function MessageBubble({ role, text }) {
  return <div className={`message ${role}`}>{text}</div>;
}

export default MessageBubble;
