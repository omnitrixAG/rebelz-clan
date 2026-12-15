export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col">
            <span className="wordmark foot-brand">
              <img className="foot-patch" src="/patch-placeholder.png" alt="Rebelz Clan patch (placeholder, pending final artwork)" />
              Rebelz Clan
            </span>
          </div>
          <div className="foot-col">
            <h3>Navigate</h3>
            <a href="#drop">The Drop</a>
            <a href="#lookbook">Lookbook</a>
            <a href="#waitlist">Join the Clan</a>
          </div>
          <div className="foot-col">
            <h3>Contact</h3>
            <a href="https://instagram.com/rebelzclanszn" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://wa.me/277059023059" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="foot-base">
          <span>© {year} Rebelz Clan. All rights reserved.</span>
          <span>Abuja, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}
