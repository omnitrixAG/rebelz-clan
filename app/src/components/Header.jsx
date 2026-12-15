import { useEffect, useState } from "react";
import { RATES, useCurrency } from "../currency";

export default function Header() {
  const { code, setCode } = useCurrency();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#drop", label: "The Drop" },
    { href: "#lookbook", label: "Lookbook" },
    { href: "#waitlist", label: "Waitlist" },
  ];

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="nav wrap">
        <a className="brand" href="#top">
          <img src="/logo.jpg" alt="Rebelz Clan" />
          <span className="wordmark">Rebelz Clan</span>
        </a>
        <nav className="navlinks">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <label className="currency-switch">
          <span className="sr-only">Display currency</span>
          <select value={code} onChange={(e) => setCode(e.target.value)} aria-label="Display currency">
            {Object.entries(RATES).map(([c, r]) => (
              <option key={c} value={c}>{r.symbol} {c}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? "bar open" : "bar"} />
          <span className={open ? "bar open" : "bar"} />
        </button>
      </div>
      <nav id="mobile-nav" className={open ? "mobile-nav open" : "mobile-nav"}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
