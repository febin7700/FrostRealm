// SideSocialEvent.jsx
import React, { useEffect, useState } from "react";

export default function SideSocialEvent() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const sections = Array.from(document.querySelectorAll("section"));
    if (!sections.length) return;

    const getBrightnessFromColor = (colorStr) => {
      const m = colorStr && colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return null;
      const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
      return (r * 299 + g * 587 + b * 114) / 1000;
    };

    const isSectionDark = (el) => {
      const cs = getComputedStyle(el);
      let bg = cs.backgroundColor || "";
      if (!bg || bg === "transparent" || bg.startsWith("rgba(0, 0, 0, 0)")) {
        bg = cs.color || "rgb(255,255,255)";
      }
      const brightness = getBrightnessFromColor(bg);
      if (brightness === null) return false;
      return brightness < 128; // dark if brightness below midpoint
    };

    const obs = new IntersectionObserver(
      (entries) => {
        // pick most visible entry
        let best = null;
        for (const e of entries) {
          if (!best || e.intersectionRatio > best.intersectionRatio) best = e;
        }
        if (best && best.isIntersecting) {
          setIsDark(isSectionDark(best.target));
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <aside
      className="fixed left-0 top-0 h-full w-[142px] z-40 border-r border-black/10 dark:border-white/10 flex flex-col items-center transition-colors duration-300"
      aria-label="social"
      style={{ color: isDark ? "#fff" : "#111" }}
    >

      {/* Logo image at the top */}
      <div className="w-full h-20 flex items-center justify-center">
        <img
          src="/icon/WLOGO.png"
          alt="Company Logo"
          className="w-[88px] h-[88px] object-contain"
        />
      </div>

      {/* center spacer fills remaining vertical space */}
      <div className="flex-1" />

      {/* bottom socials */}
      <div className="mb-5 flex flex-col items-center gap-5">
        <a
          href="#"
          aria-label="LinkedIn"
          className="opacity-80 hover:opacity-100 transition-opacity"
          target="_blank"
          rel="noreferrer"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
            <rect x="7" y="10" width="2.4" height="7" fill="currentColor" />
            <circle cx="8.2" cy="7.6" r="1.2" fill="currentColor" />
            <path d="M12 10.2h2.2a3 3 0 0 1 3 3v3.8H14.8v-3c0-.9-.5-1.6-1.5-1.6-1 0-1.4.8-1.4 1.6v3H10v-7h2z" fill="currentColor" />
          </svg>
        </a>
        <a
          href="#"
          aria-label="Instagram"
          className="opacity-80 hover:opacity-100 transition-opacity"
          target="_blank"
          rel="noreferrer"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="16.8" cy="7.2" r="1.2" fill="currentColor" />
          </svg>
        </a>
        <a
          href="#"
          aria-label="Vimeo"
          className="opacity-80 hover:opacity-100 transition-opacity"
          target="_blank"
          rel="noreferrer"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M4.5 8.5c1.2-.9 2.6-1.4 3.7-.6 1 .7.8 2.2 1.8 4.3 1 2.1 1.6 2.4 2.2 2.2.7-.3 2.4-2.2 3.6-4.5 1.2-2.3-.4-3.6-2.1-2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
      <div className="mb-4 text-[10px] tracking-widest opacity-60">EN / FR</div>
    </aside>
  );
}