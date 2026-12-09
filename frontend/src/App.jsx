import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { useChat } from "./hooks/useChat";
import "./styles/App.css";

function App() {
  const { messages, loading, error, sendMessage } = useChat();

  return (
    <div className="app">
      <h1>AI Chat Assistant</h1>

      <ChatWindow messages={messages} loading={loading} />

      {error && <p className="error">Oops! {error}</p>}

      <ChatInput onSend={sendMessage} disabled={loading} />
    </div>
  );
}

export default App;
