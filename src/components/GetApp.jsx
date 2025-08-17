import "./GetApp.css";

export default function GetApp() {
  return (
    <section id="getapp" className="getapp">
      <div className="container getapp-inner">
        <h2 className="getapp-title">Get the JaGedo App</h2>
        <p className="getapp-subtitle">
          Download the app and start building with verified professionals today.
        </p>

        <div className="store-links">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/store/googleplay.png"
              alt="Get it on Google Play"
              className="store-badge"
            />
          </a>

          <a
            href="https://apps.apple.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/store/appstore.png"
              alt="Download on the App Store"
              className="store-badge"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
