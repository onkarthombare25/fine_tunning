"use client";
import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/analyze`, {
        message: userMessage.text,
      });

      const aiMessage = { sender: "ai", text: response.data.response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { sender: "ai", text: "Error: Could not connect to backend. Ensure Python server is running." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 style={{ textAlign: "center" }}>📈 AI Stock Analyst</h1>
      
      <div className="chat-box">
        {messages.length === 0 && (
          <p style={{ color: "#64748b", textAlign: "center", marginTop: "100px" }}>
            Ask me about a stock (e.g., "Analyze TSLA based on recent news")
          </p>
        )}
        
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender === "user" ? "user-msg" : "ai-msg"}`}>
            <strong>{msg.sender === "user" ? "You: " : "Agent: "}</strong>
            {msg.text}
          </div>
        ))}
        {loading && <div className="message loading">Agent is researching...</div>}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Enter stock ticker or question..."
          disabled={loading}
        />
        <button onClick={sendMessage} disabled={loading}>
          {loading ? "Thinking..." : "Analyze"}
        </button>
      </div>

      <div className="disclaimer">
        ⚠️ Disclaimer: This AI can make mistakes. This is not financial advice. Do your own research.
      </div>
    </div>
  );
}