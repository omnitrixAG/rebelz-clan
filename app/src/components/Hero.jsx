import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-bg" src="/hero-medusa.jpg" alt="Rebelz Clan campaign" />
      <div className="hero-scrim" />
      <div className="hero-content wrap">
        <p className="hero-eyebrow reveal">Winter Capsule</p>
        <h1 className="reveal">Rebelz by Wave</h1>
        <div className="hero-actions reveal">
          <a className="cta-rect" href="#waitlist">Shop the Drop</a>
          <Countdown />
        </div>
      </div>
    </section>
  );
}
