import MessageBubble from "./MessageBubble";

function MessageList({ messages }) {
  return messages.map((m, i) => <MessageBubble key={i} role={m.role} text={m.text} />);
}

export default MessageList;
