import { Menu } from "lucide-react";
import React, { useRef, useState } from "react";

function ChatWindow({
  messages,
  loading,
  input,
  setInput,
  sendMessage,
  onMenuClick,
}) {
  const fileInputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const suggestions = [
    {
      icon: "💡",
      title: "Explain something",
      text: "Explain how artificial intelligence works.",
    },
    {
      icon: "💻",
      title: "Write some code",
      text: "Write a React component for a login page.",
    },
    {
      icon: "🚀",
      title: "Explore ideas",
      text: "Give me five innovative project ideas.",
    },
    {
      icon: "📚",
      title: "Learn something",
      text: "Teach me JavaScript from beginner to advanced.",
    },
  ];

  // Handle file selection
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setSelectedFiles((prev) => [...prev, ...files]);

    // Allow selecting the same file again
    e.target.value = "";
  };

  // Remove selected file
  const removeFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <main className="main-content">
      {/* Header */}
      <header className="chat-header">
        <div className="mobile-brand">
          <button
            className="mobile-menu-btn"
            onClick={onMenuClick}
            title="Open menu"
          >
            <Menu size={23} />
          </button>
          <span>✦</span> Nexora AI
        </div>

        <div className="model-selector">
          <span className="status-dot"></span>
          Nexora AI Assistant
          <span className="dropdown-arrow">⌄</span>
        </div>

        <button className="share-btn">↗ Share</button>
      </header>

      {/* Chat Body */}
      <section className="chat-body">
        {messages.length === 0 ? (
          <div className="welcome-screen">
            <div className="welcome-icon">✦</div>

            <p className="welcome-tagline">YOUR INTELLIGENT AI ASSISTANT</p>

            <h1>
              Hello,
              <br />
              <span>What can I help you with?</span>
            </h1>

            <p className="welcome-description">
              Ask me anything. Let's explore ideas, solve problems and create
              something amazing together.
            </p>

            {/* Suggestions */}
            <div className="suggestion-grid">
              {suggestions.map((item, index) => (
                <button
                  className="suggestion-card"
                  key={index}
                  onClick={() => setInput(item.text)}
                >
                  <span className="suggestion-icon">{item.icon}</span>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                  <span className="card-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="messages-container">
            {messages.map((message, index) => (
              <div className="message-row" key={index}>
                <div className="message-avatar">
                  {message.role === "user" ? "K" : "✦"}
                </div>

                <div className="message-content">
                  <h4>{message.role === "user" ? "You" : "Nexora AI"}</h4>

                  <p>{message.content}</p>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {loading && (
              <div className="message-row">
                <div className="message-avatar">✦</div>

                <div className="message-content">
                  <h4>Nexora AI</h4>
                  <p>Thinking...</p>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Input Area */}
      <footer className="chat-footer">
        <div className="input-wrapper">
          <textarea
            placeholder="Message Nexora AI..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows="1"
          />

          {/* Selected Files */}
          {selectedFiles.length > 0 && (
            <div className="selected-files">
              {selectedFiles.map((file, index) => (
                <div className="selected-file" key={index}>
                  <span>📎 {file.name}</span>

                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    title="Remove file"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="input-actions">
            <div className="input-tools">
              {/* Hidden File Input */}
              <input
                type="file"
                ref={fileInputRef}
                hidden
                multiple
                accept="image/*,.pdf,.doc,.docx,.txt,.xls,.xlsx"
                onChange={handleFileChange}
              />

              <span>AI can make mistakes. Verify important information.</span>
            </div>

            <button
              className="send-btn"
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              title="Send message"
            >
              {loading ? "..." : "↑"}
            </button>
          </div>
        </div>

        <p className="footer-text">
          Powered by <span>Nexora AI</span> · Built with React & Node.js
        </p>
      </footer>
    </main>
  );
}

export default ChatWindow;
