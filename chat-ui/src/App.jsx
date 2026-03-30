import { useState } from "react";
import ChatWindow from "./Components/ChatWindow";
import ChatInput from "./Components/ChatInput";

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    // Add user message to UI immediately
    const userMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      // Add AI reply to UI
      const aiMessage = { role: "assistant", content: data.reply };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      // Handle error gracefully
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = async () => {
    await fetch("http://127.0.0.1:5000/chat/reset", { method: "POST" });
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-2xl mx-auto shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-blue-500">
        <h1 className="text-white font-semibold text-lg">🤖 AI Chat</h1>
        <button
          onClick={resetChat}
          className="text-white text-sm underline hover:no-underline"
        >
          Reset Chat
        </button>
      </div>

      {/* Messages */}
      <ChatWindow messages={messages} loading={loading} />

      {/* Input */}
      <ChatInput onSend={sendMessage} loading={loading} />
    </div>
  );
}

export default App;
