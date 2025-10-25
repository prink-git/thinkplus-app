import React, { useState } from "react";
import { motion } from "framer-motion";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you?", from: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { text: input, from: "user" }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "This is an AI response placeholder.", from: "bot" },
      ]);
    }, 500);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      <button
        className="bg-pink-500 p-3 rounded-full shadow-lg text-white"
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {open && (
        <motion.div
          className="w-80 bg-black/90 text-white rounded-xl shadow-lg mt-2 overflow-hidden"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="p-3 h-64 overflow-y-auto flex flex-col gap-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded ${
                  m.from === "user"
                    ? "bg-pink-500 self-end text-right"
                    : "bg-purple-900 self-start text-left"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 p-2 bg-black/80">
            <input
              className="flex-1 p-2 rounded text-black"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button className="bg-pink-500 px-3 rounded" onClick={sendMessage}>
              Send
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Chatbot;
