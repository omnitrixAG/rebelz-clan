import { useEffect } from "react";

export default function Waitlist() {
  useEffect(() => {
    if (window.Tally) {
      window.Tally.loadEmbeds();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section id="waitlist" style={{ background: "var(--paper)", color: "var(--ink)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap" style={{ maxWidth: 640, textAlign: "left" }}>
        <p className="cd-label reveal" style={{ color: "#6b5225" }}>Be First</p>
        <h2 className="reveal" style={{ margin: "0 0 14px", fontSize: "2rem", fontWeight: 400 }}>
          Join the Clan
        </h2>
        <p className="reveal" style={{ color: "#4d473a", margin: "0 0 32px", maxWidth: 420 }}>
          Get early access to the winter capsule before it's public.
        </p>
        <iframe
          className="reveal"
          style={{ width: "100%", border: "none" }}
          data-tally-src="https://tally.so/embed/aOBZqv?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
          height="300"
          title="Rebelz Clan waitlist"
        />
      </div>
    </section>
  );
}
