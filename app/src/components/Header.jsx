import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="nav wrap">
        <a className="brand" href="#top">
          <img src="/logo.jpg" alt="Rebelz Clan" />
          <span className="wordmark">Rebelz Clan</span>
        </a>
        <nav className="navlinks">
          <a href="#drop">The Drop</a>
          <a href="#lookbook">Lookbook</a>
          <a href="#waitlist">Waitlist</a>
        </nav>
      </div>
    </header>
  );
}
