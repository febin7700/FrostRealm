// EventFooter.jsx
import React, { useRef } from "react";
import MvtLensCanvas from "../../MvtLensCanvas";


export default function EventFooter() {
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
    <footer className="relative">
       <div className="bg-[#ffffff] text-black overflow-hidden ">
      {/* Fixed: Added w-full max-w-[180vh] and overflow-hidden to prevent double scrollbars */}
      <div
        ref={wrapRef}
        onMouseMove={onHeroMove}
        onMouseLeave={onHeroLeave}
        className="relative h-[80vh] w-full max-w-[180vh] ml-[141px] mt-[-30px] overflow-hidden"
      >
        <div className="absolute inset-0">
          <MvtLensCanvas imagePath="/MVT.png" width={0.045} strength={0.085} aberration={0.012} glow={0.35} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          
        </div>
        {/* Glass hover line - improved visibility and smoother transition */}
        <div
          ref={lineRef}
          className="pointer-events-none absolute inset-y-0 w-[3px] left-0 opacity-0 transition-all duration-300 ease-out"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.0), rgba(255,255,255,0.7), rgba(255,255,255,0.0))",
            backdropFilter: "blur(2px)",
            boxShadow: "0 0 25px rgba(255,255,255,0.4)",
          }}
        />
      </div>
      </div>
      {/* Footer background band */}
      <div className="bg-[#ffffff] text-black overflow-hidden pl-[142px] ">
        <div className="mx-auto w-full max-w-[2100px]">
          {/* White panel behind contact columns */}
          <div className="bg-[#bebebe] text-black w-full px-8 md:px-12 py-12 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold tracking-widest text-sm mb-3 text-[#333]">GENERAL CONTACT</h3>
                <p className="text-sm opacity-80">Mail: events@winterwonderland.com</p>
                <p className="text-sm opacity-80">Tel: +1234567890</p>
              </div>
              <div>
                <h3 className="font-semibold tracking-widest text-sm mb-3 text-[#333]">EVENT LOCATION</h3>
                <p className="text-sm opacity-80">Winter Wonderland Park</p>
                <p className="text-sm opacity-80">123 Snowflake Avenue</p>
                <p className="text-sm opacity-80">North Pole, NP 10001</p>
              </div>
              <div>
                <h3 className="font-semibold tracking-widest text-sm mb-3 text-[#333]">SOCIAL NETWORK</h3>
                <ul className="text-sm opacity-80 space-y-1">
                  <li>LinkedIn</li>
                  <li>Instagram</li>
                  <li>Vimeo</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 py-6 text-center text-xs text-black/60">
            FROSTREALM EVENTS • ALL RIGHTS RESERVED 2025
          </div>
        </div>
      </div>
    </footer>
  );
}