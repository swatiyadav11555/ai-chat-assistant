import { useEffect, useRef } from "react";
import MessageList from "./MessageList";
import Loader from "./Loader";
import "../styles/ChatWindow.css";

function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  // Scroll to the newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-box">
      <MessageList messages={messages} />
      {loading && <Loader />}
      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;
