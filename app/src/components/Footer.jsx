export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col">
            <span className="wordmark">Rebelz Clan</span>
          </div>
          <div className="foot-col">
            <h4>Navigate</h4>
            <a href="#drop">The Drop</a>
            <a href="#lookbook">Lookbook</a>
            <a href="#waitlist">Join the Clan</a>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp</a>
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
