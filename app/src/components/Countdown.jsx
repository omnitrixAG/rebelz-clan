import { useEffect, useState } from "react";

const TARGET = new Date("2026-12-20T00:00:00+02:00").getTime();

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  const [t, setT] = useState(TARGET - Date.now());

  useEffect(() => {
    const id = setInterval(() => setT(TARGET - Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const live = t <= 0;
  const days = Math.max(0, Math.floor(t / 86400000));
  const hours = Math.max(0, Math.floor((t / 3600000) % 24));
  const mins = Math.max(0, Math.floor((t / 60000) % 60));
  const secs = Math.max(0, Math.floor((t / 1000) % 60));

  return (
    <div className="cd-wrap">
      <span className="cd-label">{live ? "The drop is live" : "Launching in"}</span>
      {!live && (
        <span className="cd-time">
          {pad(days)} : {pad(hours)} : {pad(mins)} : {pad(secs)}
        </span>
      )}
    </div>
  );
}
