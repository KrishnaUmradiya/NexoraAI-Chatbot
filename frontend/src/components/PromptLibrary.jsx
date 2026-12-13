import React, { useState } from "react";
import { Search, Copy, Sparkles, ArrowUpRight } from "lucide-react";
import "./PromptLibrary.css";

const prompts = [
  {
    id: 1,
    title: "Explain a concept",
    description: "Understand any difficult topic in simple words.",
    category: "Learning",
    prompt: "Explain [topic] in simple words with examples.",
  },
  {
    id: 2,
    title: "Generate React component",
    description: "Create a reusable React component.",
    category: "Coding",
    prompt:
      "Create a reusable React component for [purpose]. Include clean code and CSS.",
  },
  {
    id: 3,
    title: "Fix my code",
    description: "Find and explain errors in your code.",
    category: "Coding",
    prompt:
      "Review this code, find the errors, and explain how to fix them: [paste code]",
  },
  {
    id: 4,
    title: "Write a professional email",
    description: "Create a clear and professional email.",
    category: "Writing",
    prompt:
      "Write a professional email about [topic] in a polite and simple tone.",
  },
  {
    id: 5,
    title: "Generate project ideas",
    description: "Discover useful project ideas for your skills.",
    category: "Creativity",
    prompt:
      "Suggest 10 unique project ideas using [technology]. Include a short description for each.",
  },
  {
    id: 6,
    title: "Prepare for an interview",
    description: "Practice common interview questions and answers.",
    category: "Learning",
    prompt:
      "Prepare me for a [job role] interview. Ask me questions one by one and explain the answers.",
  },
  {
    id: 7,
    title: "Business growth strategy",
    description: "Get practical ideas to grow a business.",
    category: "Business",
    prompt:
      "Suggest a practical growth strategy for a [business type] with a limited budget.",
  },
  {
    id: 8,
    title: "Create social media content",
    description: "Generate engaging posts and captions.",
    category: "Writing",
    prompt:
      "Create 5 engaging social media captions about [topic] for [platform].",
  },
];

const categories = [
  "All",
  "Coding",
  "Writing",
  "Learning",
  "Business",
  "Creativity",
];

function PromptLibrary({ onUsePrompt }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [copiedId, setCopiedId] = useState(null);

  const filteredPrompts = prompts.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.prompt.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleCopy = async (prompt, id) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      alert("Unable to copy prompt.");
    }
  };

  return (
    <main className="prompt-library-page">
      <div className="prompt-library-header">
        <div>
          <span className="page-eyebrow">
            <Sparkles size={15} /> YOUR AI TOOLKIT
          </span>
          <h1>Prompt Library</h1>
          <p>
            Discover ready-to-use prompts and get better results from Nexora AI.
          </p>
        </div>
      </div>

      <div className="prompt-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search prompts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="prompt-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="prompt-results-heading">
        <h2>Ready-to-use prompts</h2>
        <span>{filteredPrompts.length} prompts</span>
      </div>

      <div className="prompt-grid">
        {filteredPrompts.map((item) => (
          <div className="prompt-card" key={item.id}>
            <div className="prompt-card-top">
              <span className="prompt-category-tag">{item.category}</span>
              <Sparkles size={19} className="prompt-card-icon" />
            </div>

            <h3>{item.title}</h3>
            <p className="prompt-description">{item.description}</p>

            <div className="prompt-preview">{item.prompt}</div>

            <div className="prompt-card-actions">
              <button
                className="prompt-copy-btn"
                onClick={() => handleCopy(item.prompt, item.id)}
              >
                <Copy size={15} />
                {copiedId === item.id ? "Copied!" : "Copy"}
              </button>

              <button
                className="prompt-use-btn"
                onClick={() => onUsePrompt?.(item.prompt)}
              >
                Use Prompt <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPrompts.length === 0 && (
        <div className="prompt-empty">
          <Search size={30} />
          <h3>No prompts found</h3>
          <p>Try another search or select a different category.</p>
        </div>
      )}
    </main>
  );
}

export default PromptLibrary;
