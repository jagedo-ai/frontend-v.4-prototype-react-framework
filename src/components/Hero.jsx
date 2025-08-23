import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaTools, FaUserTie, FaHardHat, FaStore } from "react-icons/fa";
import ChatBar from "./ChatBar";
import "./Hero.css";

export default function Hero() {
  const [showRoles, setShowRoles] = useState(false);
  const navigate = useNavigate();

  // Send the message from the AI bar (hook up to your API later)
  async function handleChatSubmit(text) {
    console.log("JaGedo AI prompt:", text);
  }

  // Navigate to signup with optional role query
  function goSignup(role) {
    const qs = role ? `?role=${encodeURIComponent(role)}` : "";
    navigate(`/signup${qs}`);
  }

  // First click reveals roles; second click goes to /signup
  function handleCtaClick() {
    if (!showRoles) setShowRoles(true);
    else goSignup(); // no role -> plain /signup
  }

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
            onClick={handleCtaClick}
            aria-expanded={showRoles}
            aria-controls="hero-roles"
          >
            Sign up for free!
          </button>
        </div>

        {/* Roles with icons (appear after CTA click) */}
        {showRoles && (
          <div
            id="hero-roles"
            className="hero-roles fade-in"
            role="tablist"
            aria-label="Choose your role"
          >
            <button className="role-btn" onClick={() => goSignup("customer")}>
              <FaUser className="role-icon" /> Customer
            </button>
            <button className="role-btn" onClick={() => goSignup("fundi")}>
              <FaTools className="role-icon" /> Fundi
            </button>
            <button className="role-btn" onClick={() => goSignup("professional")}>
              <FaUserTie className="role-icon" /> Professional
            </button>
            <button className="role-btn" onClick={() => goSignup("contractor")}>
              <FaHardHat className="role-icon" /> Contractor
            </button>
            <button className="role-btn" onClick={() => goSignup("hardware")}>
              <FaStore className="role-icon" /> Hardware
            </button>
          </div>
        )}

        {/* Lovable-style AI Chat Bar */}
        <ChatBar onSubmit={handleChatSubmit} />
      </div>
    </section>
  );
}
