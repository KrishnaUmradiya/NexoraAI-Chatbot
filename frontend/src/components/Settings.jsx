import React, { useEffect, useState } from "react";
import {
  Palette,
  MessageSquare,
  Bot,
  Shield,
  Info,
  Sun,
  Moon,
  Monitor,
  Trash2,
  RotateCcw,
  Check,
  ChevronRight,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "./Settings.css";

const defaultSettings = {
  theme: "dark",
  enterToSend: true,
  showSuggestions: true,
  responseStyle: "balanced",
  defaultModel: "gemini-3.8-flash",
};

function Settings({ onClearChats }) {
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("nexoraSettings");
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState(false);

  // Save preferences locally
  useEffect(() => {
    localStorage.setItem("nexoraSettings", JSON.stringify(settings));

    // Apply theme
    const theme = settings.theme;

    if (theme === "system") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      document.body.classList.toggle("light-theme", !isDark);
    } else {
      document.body.classList.toggle("light-theme", theme === "light");
    }
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSavedMessage(true);

    setTimeout(() => {
      setSavedMessage(false);
    }, 2000);
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    setSavedMessage(true);
  };

  const clearAllData = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear your chat history and reset your settings?",
    );

    if (confirmed) {
      onClearChats?.();
      setSettings(defaultSettings);
      localStorage.removeItem("nexoraChatHistory");
    }
  };

  return (
    <main className="settings-page">
      {/* Header */}
      <div className="settings-header">
        <div>
          <span className="settings-tag">PREFERENCES</span>
          <h1>Settings</h1>
          <p>Customize your Nexora AI experience.</p>
        </div>

        <div className="save-indicator">
          {savedMessage && (
            <>
              <Check size={15} />
              Changes saved
            </>
          )}
        </div>
      </div>

      {/* Appearance */}
      <section className="settings-section">
        <div className="settings-section-title">
          <div className="settings-icon purple">
            <Palette size={20} />
          </div>

          <div>
            <h2>Appearance</h2>
            <p>Customize how Nexora AI looks.</p>
          </div>
        </div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Theme</h3>
            <p>Choose your preferred appearance.</p>
          </div>

          <div className="theme-options">
            {[
              { id: "light", label: "Light", icon: Sun },
              { id: "dark", label: "Dark", icon: Moon },
              { id: "system", label: "System", icon: Monitor },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={
                    theme === item.id ? "theme-btn selected" : "theme-btn"
                  }
                  onClick={() => toggleTheme(item.id)}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chat Preferences */}
      <section className="settings-section">
        <div className="settings-section-title">
          <div className="settings-icon blue">
            <MessageSquare size={20} />
          </div>

          <div>
            <h2>Chat Preferences</h2>
            <p>Manage your conversation experience.</p>
          </div>
        </div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Enter to send</h3>
            <p>Press Enter to send messages.</p>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.enterToSend}
              onChange={(e) => updateSetting("enterToSend", e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Show suggestions</h3>
            <p>Display suggested prompts on the welcome screen.</p>
          </div>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.showSuggestions}
              onChange={(e) =>
                updateSetting("showSuggestions", e.target.checked)
              }
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </section>

      {/* AI Preferences */}
      <section className="settings-section">
        <div className="settings-section-title">
          <div className="settings-icon pink">
            <Bot size={20} />
          </div>

          <div>
            <h2>AI Preferences</h2>
            <p>Customize your AI response behavior.</p>
          </div>
        </div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Default AI Model</h3>
            <p>Choose the model used for new conversations.</p>
          </div>

          <select
            className="settings-select"
            value={settings.defaultModel}
            onChange={(e) => updateSetting("defaultModel", e.target.value)}
          >
            <option value="gemini-3.8-flash">Gemini 3.8 Flash</option>
          </select>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Response Style</h3>
            <p>Choose how Nexora AI responds to you.</p>
          </div>

          <select
            className="settings-select"
            value={settings.responseStyle}
            onChange={(e) => updateSetting("responseStyle", e.target.value)}
          >
            <option value="concise">Concise</option>
            <option value="balanced">Balanced</option>
            <option value="detailed">Detailed</option>
          </select>
        </div>
      </section>

      {/* Privacy */}
      <section className="settings-section">
        <div className="settings-section-title">
          <div className="settings-icon green">
            <Shield size={20} />
          </div>

          <div>
            <h2>Data & Privacy</h2>
            <p>Manage locally stored application data.</p>
          </div>
        </div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Local preferences</h3>
            <p>
              Your preferences are stored in this browser. They are not saved in
              a database.
            </p>
          </div>

          <span className="local-badge">Local</span>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Reset preferences</h3>
            <p>Restore all settings to their default values.</p>
          </div>

          <button className="reset-btn" onClick={resetSettings}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-option">
          <div className="option-info">
            <h3>Clear all data</h3>
            <p>Clear chat history and reset your preferences.</p>
          </div>

          <button className="delete-btn" onClick={clearAllData}>
            <Trash2 size={15} />
            Clear data
          </button>
        </div>
      </section>

      {/* About */}
      <section className="settings-section about-section">
        <div className="settings-section-title">
          <div className="settings-icon orange">
            <Info size={20} />
          </div>

          <div>
            <h2>About Nexora AI</h2>
            <p>Information about your AI assistant.</p>
          </div>
        </div>

        <div className="about-content">
          <div className="about-brand">
            <div className="brand-icon">✦</div>

            <div>
              <h3>Nexora AI</h3>
              <p>Your intelligent AI assistant</p>
            </div>
          </div>

          <div className="about-details">
            <div>
              <span>Version</span>
              <strong>1.0.0</strong>
            </div>

            <div>
              <span>AI Provider</span>
              <strong>Google Gemini</strong>
            </div>

            <div>
              <span>Plan</span>
              <strong>Free Plan</strong>
            </div>
          </div>
        </div>
      </section>

      <p className="settings-footer">Made with ✦ for Nexora AI</p>
    </main>
  );
}

export default Settings;
