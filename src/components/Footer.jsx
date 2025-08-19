import "./Footer.css";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="pp-footer">
      <div className="container">
        {/* Middle Row: Links left, Social icons right */}
        <div className="pp-middle">
          {/* Links */}
          <div className="pp-links">
            <a href="#about">About</a>
            <a href="#events">Events</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Social Media */}
          <div className="pp-social">
            <a
              href="https://www.instagram.com/jagedo._/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/jagedo/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.facebook.com/JaGedoBuilders"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
            <a
              href="https://x.com/jaGedo_?t=MZB9uKEfwwnfLHQUbqd6tA&s=09"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
            >
              <FaXTwitter />
            </a>
            <a
              href="https://www.tiktok.com/@_jagedo?_t=ZM-8z0T2nAzU85&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tiktok"
            >
              <FaTiktok />
            </a>
          </div>
        </div>

        {/* Divider */}
        <hr className="pp-divider" />

        {/* Bottom Row */}
        <div className="pp-bottom-row">
          <p className="pp-fineprint">
            © {new Date().getFullYear()} JaGedo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
