import React from "react";
import {
  Code2,
  PenLine,
  GraduationCap,
  BriefcaseBusiness,
  Palette,
  Lightbulb,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import "./ExploreAI.css";

const exploreCategories = [
  {
    title: "Coding & Development",
    description:
      "Build projects, debug code, and improve your programming skills.",
    icon: Code2,
    color: "purple",
    prompts: [
      "Explain React hooks with simple examples.",
      "Help me debug my JavaScript code.",
      "Create a responsive React navbar.",
    ],
  },
  {
    title: "Writing & Content",
    description: "Write emails, articles, captions, and creative content.",
    icon: PenLine,
    color: "pink",
    prompts: [
      "Write a professional job application email.",
      "Create an engaging Instagram caption.",
      "Write a short blog about artificial intelligence.",
    ],
  },
  {
    title: "Learning & Education",
    description:
      "Learn new topics, prepare for exams, and practice interviews.",
    icon: GraduationCap,
    color: "blue",
    prompts: [
      "Teach me database concepts with examples.",
      "Prepare interview questions for a React developer.",
      "Explain Node.js in beginner-friendly language.",
    ],
  },
  {
    title: "Business & Career",
    description: "Explore business ideas, career guidance, and productivity.",
    icon: BriefcaseBusiness,
    color: "orange",
    prompts: [
      "Suggest some low-budget business ideas.",
      "Help me improve my developer resume.",
      "Create a weekly productivity plan.",
    ],
  },
  {
    title: "Design & Creativity",
    description: "Generate creative ideas for designs, brands, and projects.",
    icon: Palette,
    color: "green",
    prompts: [
      "Suggest a modern color palette for my website.",
      "Give me unique names for an AI startup.",
      "Suggest creative portfolio website ideas.",
    ],
  },
  {
    title: "Ideas & Problem Solving",
    description: "Think through challenges and discover new possibilities.",
    icon: Lightbulb,
    color: "yellow",
    prompts: [
      "Give me 10 unique final-year project ideas.",
      "Help me solve a problem step by step.",
      "Suggest ways to improve my daily routine.",
    ],
  },
];

function ExploreAI({ onUsePrompt }) {
  return (
    <main className="explore-ai-page">
      <section className="explore-hero">
        <div className="explore-hero-content">
          <span className="explore-eyebrow">
            <Sparkles size={15} /> DISCOVER WHAT'S POSSIBLE
          </span>

          <h1>
            Explore the power of
            <span> Nexora AI</span>
          </h1>

          <p>
            From coding and learning to creativity and business, discover new
            ways to get things done with AI.
          </p>
        </div>

        <div className="explore-hero-icon">
          <Sparkles size={65} />
        </div>
      </section>

      <section className="explore-section">
        <div className="explore-section-heading">
          <div>
            <h2>Explore AI categories</h2>
            <p>Choose a category and start exploring.</p>
          </div>
          <span>{exploreCategories.length} categories</span>
        </div>

        <div className="explore-grid">
          {exploreCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article className="explore-card" key={category.title}>
                <div className={`explore-card-icon ${category.color}`}>
                  <Icon size={23} />
                </div>

                <h3>{category.title}</h3>
                <p className="explore-card-description">
                  {category.description}
                </p>

                <div className="explore-prompts">
                  <span className="explore-prompts-label">
                    TRY THESE PROMPTS
                  </span>

                  {category.prompts.map((prompt) => (
                    <button
                      className="explore-prompt"
                      key={prompt}
                      onClick={() => onUsePrompt?.(prompt)}
                    >
                      <span>{prompt}</span>
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default ExploreAI;
