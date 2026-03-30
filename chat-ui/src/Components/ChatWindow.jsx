import { useEffect, useRef } from "react";
import Message from "./Message";

function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  // Auto scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]); // runs every time messages changes

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {messages.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          Start a conversation! 👋
        </p>
      )}

      {messages.map((msg, index) => (
        <Message key={index} role={msg.role} content={msg.content} />
      ))}

      {loading && (
        <div className="flex justify-start mb-3">
          <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl text-sm rounded-bl-none">
            Thinking...
          </div>
        </div>
      )}

      {/* Invisible div at bottom for scroll target */}
      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;
