import React from "react";
import { NavLink } from "react-router-dom";

import {
  Bot,
  Bookmark,
  Sparkles,
  Settings,
  Plus,
  MoreHorizontal,
  X,
} from "lucide-react";

function Sidebar({ onNewChat, isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          {/* Brand */}
          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>Nexora AI</span>

            <button className="sidebar-close" onClick={onClose}>
              <X size={21} />
            </button>
          </div>

          {/* New Chat */}
          <button
            className="new-chat-btn"
            onClick={() => {
              onNewChat();
              onClose();
            }}
          >
            <Plus size={20} />
            <span>New Chat</span>
          </button>

          {/* Workspace */}
          <div className="sidebar-section">
            <p className="sidebar-label">WORKSPACE</p>

            <NavLink
              to="/"
              end
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Bot size={19} />
              <span>AI Assistant</span>
            </NavLink>

            <NavLink
              to="/prompt-library"
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Bookmark size={19} />
              <span>Prompt Library</span>
            </NavLink>

            <NavLink
              to="/explore-ai"
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Sparkles size={19} />
              <span>Explore AI</span>
            </NavLink>

            <NavLink
              to="/settings"
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Settings size={19} />
              <span>Settings</span>
            </NavLink>
          </div>
        </div>

        {/* User Profile */}
        <div className="sidebar-bottom">
          <div className="user-profile">
            <div className="avatar">U</div>

            <div className="user-info">
              <h4>User</h4>
              <p>Free Plan</p>
            </div>

            <button className="profile-menu">
              <MoreHorizontal size={20} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
