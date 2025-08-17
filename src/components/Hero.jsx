import { FaUser, FaTools, FaUserTie, FaHardHat, FaStore } from "react-icons/fa";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        {/* Headline */}
        <h1 className="hero-title">A One-Stop Construction Platform</h1>
        <p className="hero-subtitle">Build Safe, Quality and Sustainably</p>

        {/* CTA */}
        <div className="hero-cta">
          <a href="#getapp" className="btn btn-solid btn-cta">
            Get the App
          </a>
        </div>

        {/* Roles with icons */}
        <div className="hero-roles" role="tablist" aria-label="Choose your role">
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
      </div>
    </section>
  );
}

