const ITEMS = ["Rebelz Clan", "Winter Capsule", "Abuja", "Luxury Streetwear", "Rebelz Clan", "Winter Capsule", "Abuja", "Luxury Streetwear"];

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee" data-marquee>
        {ITEMS.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
        {ITEMS.map((t, i) => (
          <span key={`dup-${i}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}
