// IntroSection.jsx
import React from "react";

export default function IntroSection() {
  return (
    <section className="relative z-10 bg-white text-black py-16">
      <div className="mx-auto w-[min(1200px,92%)]">
        <div className="mb-6 text-xs uppercase tracking-widest text-black/60">Snow Mountain vision</div>
        <h2 className="text-center text-2xl sm:text-3xl md:text-[32px] leading-relaxed font-serif text-black/90 max-w-4xl mx-auto">
          Snow Mountain brings raw wilderness to life with immersive visuals  
and adventure-driven stories carved from natures coldest peaks.
        </h2>
      </div>
    </section>
  );
}
