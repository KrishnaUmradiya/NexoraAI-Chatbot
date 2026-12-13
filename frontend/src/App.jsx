import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import PromptLibrary from "./components/PromptLibrary";
import ExploreAI from "./components/ExploreAI";
import Settings from "./components/Settings";

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Send Message
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (error) {
      console.error("Chat API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: error.message || "Unable to connect to server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // New Chat
  const newChat = () => {
    setMessages([]);
    setInput("");
    navigate("/");
  };

  // Use Prompt from Prompt Library or Explore AI
  const handleUsePrompt = (prompt) => {
    setInput(prompt);
    navigate("/");
  };

  return (
    <div className="app-container">
      <Sidebar
        onNewChat={newChat}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <ChatWindow
              messages={messages}
              loading={loading}
              input={input}
              setInput={setInput}
              sendMessage={sendMessage}
              onMenuClick={() => setSidebarOpen(true)}
            />
          }
        />

        <Route
          path="/prompt-library"
          element={<PromptLibrary onUsePrompt={handleUsePrompt} />}
        />

        <Route
          path="/explore-ai"
          element={<ExploreAI onUsePrompt={handleUsePrompt} />}
        />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
