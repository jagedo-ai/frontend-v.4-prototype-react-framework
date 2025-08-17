import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import { FaUser, FaTools, FaStore, FaHardHat, FaUserTie } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const signupBtnRef = useRef(null);
  const menuPanelRef = useRef(null);
  const signupPanelRef = useRef(null);

  const closeAll = () => {
    setMenuOpen(false);
    setSignupOpen(false);
  };

  useEffect(() => {
    function onDocClick(e) {
      const insideMenu =
        menuPanelRef.current?.contains(e.target) ||
        menuBtnRef.current?.contains(e.target);
      const insideSignup =
        signupPanelRef.current?.contains(e.target) ||
        signupBtnRef.current?.contains(e.target);
      if (!insideMenu && !insideSignup) closeAll();
    }
    function onKey(e) {
      if (e.key === "Escape") closeAll();
    }
    function onResize() {
      closeAll();
      updateHeaderHeightVar();
    }
    document.addEventListener("click", onDocClick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  function updateHeaderHeightVar() {
    const h = headerRef.current ? headerRef.current.offsetHeight : 64;
    document.documentElement.style.setProperty("--header-h", `${h}px`);
  }
  useEffect(() => {
    updateHeaderHeightVar();
    requestAnimationFrame(updateHeaderHeightVar);
  }, []);

  // Detect desktop vs. mobile
  const isDesktop = window.matchMedia("(min-width: 769px)").matches;

  return (
    <header ref={headerRef} className="navbar">
      <div className="container navbar-row">
        <a href="/" className="logo-wrap" aria-label="JaGedo Home">
          <img src="/assets/logos/logoone.jpg" alt="JaGedo Logo" className="logo" />
        </a>

        <div className="auth-cluster">
          <a href="#login" className="btn btn-ghost">Log In</a>

          {/* Sign Up dropdown */}
          <div
            className="signup-wrap"
            onMouseEnter={() => isDesktop && setSignupOpen(true)}
            onMouseLeave={() => isDesktop && setSignupOpen(false)}
          >
            <button
              className="btn btn-solid"
              aria-haspopup="true"
              aria-expanded={signupOpen}
              onClick={() => {
                if (!isDesktop) setSignupOpen((v) => !v);
                setMenuOpen(false);
              }}
              ref={signupBtnRef}
            >
              Sign Up
            </button>
            <nav
              ref={signupPanelRef}
              className={`dropdown-panel signup-panel ${signupOpen ? "open" : ""}`}
            >
              <a href="#signup?role=customer" className="panel-item">
                <FaUser className="role-icon" /> <span>Customer</span>
              </a>
              <a href="#signup?role=fundi" className="panel-item">
                <FaTools className="role-icon" /> <span>Fundi</span>
              </a>
              <a href="#signup?role=professional" className="panel-item">
                <FaUserTie className="role-icon" /> <span>Professional</span>
              </a>
              <a href="#signup?role=contractor" className="panel-item">
                <FaHardHat className="role-icon" /> <span>Contractor</span>
              </a>
              <a href="#signup?role=hardware" className="panel-item">
                <FaStore className="role-icon" /> <span>Hardware</span>
              </a>
            </nav>
          </div>

          {/* Hamburger */}
          <div
            className="hamburger-wrap"
            onMouseEnter={() => isDesktop && setMenuOpen(true)}
            onMouseLeave={() => isDesktop && setMenuOpen(false)}
          >
            <button
              className="hamburger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => {
                if (!isDesktop) setMenuOpen((v) => !v);
                setSignupOpen(false);
              }}
              ref={menuBtnRef}
            >
              ☰
            </button>
            <nav
              ref={menuPanelRef}
              className={`dropdown-panel menu-panel ${menuOpen ? "open" : ""}`}
            >
              <a href="#about" className="panel-item">About Us</a>
              <a href="#events" className="panel-item">Events</a>
              <a href="#contact" className="panel-item">Contact</a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}





