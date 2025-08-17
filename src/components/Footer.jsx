export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="pp-footer">
      <div className="container">
        <div className="pp-top">
          <a href="/" className="pp-brand">JaGedo</a>
          <nav className="pp-links pp-primary">
            <a href="#contact">Contact</a>
            <a href="#about">About</a>
          </nav>
        </div>
        <hr className="pp-divider" />
        <div className="pp-middle">
          <nav className="pp-links pp-legal">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#legal">Legal</a>
            <a href="#cookies">Cookies</a>
          </nav>
          <div className="pp-social">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-x-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        <div className="pp-bottom-row">
          <div className="pp-fineprint">© {year} JaGedo Innovations Ltd. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
