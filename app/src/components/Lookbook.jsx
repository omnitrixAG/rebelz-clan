const frames = [
  { src: "/lookbook-1.jpg", caption: "Chapter one — Streets of Abuja" },
  { src: "/lookbook-2.jpg", caption: "Chapter two — The clan uniform" },
  { src: "/lookbook-3.jpg", caption: "Chapter three — After dark" },
];

export default function Lookbook() {
  return (
    <section id="lookbook" className="lookbook-editorial">
      <div className="section-head wrap">
        <h2>Lookbook</h2>
      </div>
      <div className="lb-track">
        {frames.map((f, i) => (
          <figure className="lb-frame reveal" key={f.src}>
            <img src={f.src} alt={f.caption} loading="lazy" />
            <div className="lb-caption-bar wrap">
              <span className="lb-index">{String(i + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}</span>
              <figcaption>{f.caption}</figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
