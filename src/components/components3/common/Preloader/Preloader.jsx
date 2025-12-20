import React, { useEffect, useState } from "react";
import "./Preloader.css";

export default function Preloader({ onFinish = () => {} }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    let p = 0;
    const tick = () => {
      // kinetic-like random easing to 100
      p += Math.ceil(Math.random() * 8 + 2);
      if (p >= 100) p = 100;
      if (!mounted) return;
      setProgress(p);
      if (p < 100) {
        setTimeout(tick, 60 + Math.random() * 80);
      } else {
        // keep visible a tiny bit then fade
        setTimeout(() => {
          setDone(true);
          setTimeout(() => onFinish(), 450);
        }, 300);
      }
    };

    const startDelay = 80;
    const id = setTimeout(tick, startDelay);

    return () => {
      mounted = false;
      clearTimeout(id);
    };
  }, [onFinish]);

  return (
    <div className={`kw-preloader ${done ? "kw--fade" : ""}`} role="status" aria-label="Loading">
      <div className="kw-inner">
        <h1 className="kw-kinetic">LOADING</h1>
        <div className="kw-underline" />
        <div className="kw-percent">{progress}%</div>
      </div>
    </div>
  );
}
