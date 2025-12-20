// LuxuryFooter.jsx
import React, { useRef } from "react";
import MvtLensCanvas from "./MvtLensCanvas";

export default function LuxuryFooter() {
  const wrapRef = useRef(null);
  const lineRef = useRef(null);

  const onHeroMove = (e) => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    if (!wrap || !line) return;
    const r = wrap.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - r.left, r.width));
    line.style.transform = `translateX(${x}px)`;
    line.style.opacity = "1";
  };

  const onHeroLeave = () => {
    const line = lineRef.current;
    if (!line) return;
    line.style.opacity = "0";
  };

  return (
    <footer className="relative mt-8">
      <div
        ref={wrapRef}
        onMouseMove={onHeroMove}
        onMouseLeave={onHeroLeave}
        className="relative h-[70vh] w-[180vh] overflow-hidden"
      >
        <div className="absolute inset-0">
          <MvtLensCanvas imagePath="/MVT.png" width={0.045} strength={0.085} aberration={0.012} glow={0.35} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          
        </div>
        {/* Glass hover line */}
        <div
          ref={lineRef}
          className="pointer-events-none absolute inset-y-0 w-[3px] left-0 opacity-0 transition-opacity duration-200"
          style={{
            
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.0), rgba(255,255,255,0.35), rgba(255,255,255,0.0))",
            backdropFilter: "blur(2px)",
            boxShadow: "0 0 18px rgba(255,255,255,0.28)",
          }}
        />
      </div>
      <div className="bg-[#bfbfbf] text-black" width="min(100%,98%)">
        <div className="mx-auto w-[min(2100px,98%)] grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
          <div>
            <h3 className="font-semibold tracking-widest text-sm mb-3">GENERAL CONTACT</h3>
            <p className="text-sm opacity-80">Mail: fakemail@hki.paris</p>
            <p className="text-sm opacity-80">Tel: +1234567890</p>
          </div>
          <div>
            <h3 className="font-semibold tracking-widest text-sm mb-3">OFFICE</h3>
            <p className="text-sm opacity-80">53, rue Notre Dame de Nazareth</p>
            <p className="text-sm opacity-80">75003 Paris, France</p>
          </div>
          <div>
            <h3 className="font-semibold tracking-widest text-sm mb-3">SOCIAL NETWORK</h3>
            <ul className="text-sm opacity-80 space-y-1">
              <li>LinkedIn</li>
              <li>Instagram</li>
              <li>Vimeo</li>
            </ul>
          </div>
        </div>
        <div className="border-t-2 border-black/10 py-4 text-center text-xs text-black/60">
          CREATE WITH PRIDE • ALL RIGHTS RESERVED 2004–2025
        </div>
      </div>
    </footer>
  );
}
