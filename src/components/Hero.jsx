import { useState } from "react";
import { FaUser, FaTools, FaUserTie, FaHardHat, FaStore } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa6";
import "./Hero.css";

export default function Hero() {
  const [showRoles, setShowRoles] = useState(false);

  return (
    <section className="hero">
      <div className="container hero-inner">
        {/* Headline */}
        <h1 className="hero-title">A One-Stop Construction Platform</h1>
        <p className="hero-subtitle">Build Safe, Quality and Sustainably</p>

        {/* CTA Button */}
        <div className="hero-cta">
          <button
            className={`btn-cta ${showRoles ? "active" : ""}`}
            onClick={() => setShowRoles(true)}
          >
            Sign up for free!
          </button>
        </div>

        {/* Roles with icons (appear after CTA click) */}
        {showRoles && (
          <div
            className="hero-roles fade-in"
            role="tablist"
            aria-label="Choose your role"
          >
            <button className="role-btn">
              <FaUser className="role-icon" /> Customer
            </button>
            <button className="role-btn">
              <FaTools className="role-icon" /> Fundi
            </button>
            <button className="role-btn">
              <FaUserTie className="role-icon" /> Professional
            </button>
            <button className="role-btn">
              <FaHardHat className="role-icon" /> Contractor
            </button>
            <button className="role-btn">
              <FaStore className="role-icon" /> Hardware
            </button>
          </div>
        )}

        {/* AI Chatbox */}
        <div className="ai-chatbox slide-up">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask JaGedo AI to help you build..."
          />
          <button className="chat-submit">
            <FaArrowUp />
          </button>
        </div>
      </div>
    </section>
  );
}

