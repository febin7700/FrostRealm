// SideSocial.jsx
import React from "react";

export default function SideSocial() {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-[142px] z-40 border-r border-black/10 dark:border-white/10
                 bg-transparent
                 flex flex-col items-center text-black dark:text-white"
      aria-label="social"
    >
      {/* top hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-black/10 dark:bg-white/10" />

      {/* Logo image at the top */}
      <div className="w-full h-20 flex items-center justify-center">
        <img 
          src="/icon/WLOGO.png" 
          alt="Company Logo" 
          className="w-[68px] h-[68px] object-contain bg-transparent" 
        />
      </div>

      {/* center spacer fills remaining vertical space */}
      <div className="flex-1" />

      {/* bottom socials */}
      <div className="mb-5 flex flex-col items-center gap-5">
        <a href="#" aria-label="LinkedIn" className="opacity-80 hover:opacity-100 transition-opacity" target="_blank" rel="noreferrer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
            <rect x="7" y="10" width="2.4" height="7" fill="currentColor"/>
            <circle cx="8.2" cy="7.6" r="1.2" fill="currentColor"/>
            <path d="M12 10.2h2.2a3 3 0 0 1 3 3v3.8H14.8v-3c0-.9-.5-1.6-1.5-1.6-1 0-1.4.8-1.4 1.6v3H10v-7h2z" fill="currentColor"/>
          </svg>
        </a>
        <a href="#" aria-label="Instagram" className="opacity-80 hover:opacity-100 transition-opacity" target="_blank" rel="noreferrer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6"/>
            <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6"/>
            <circle cx="16.8" cy="7.2" r="1.2" fill="currentColor"/>
          </svg>
        </a>
        <a href="#" aria-label="Vimeo" className="opacity-80 hover:opacity-100 transition-opacity" target="_blank" rel="noreferrer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4.5 8.5c1.2-.9 2.6-1.4 3.7-.6 1 .7.8 2.2 1.8 4.3 1 2.1 1.6 2.4 2.2 2.2.7-.3 2.4-2.2 3.6-4.5 1.2-2.3-.4-3.6-2.1-2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
      <div className="mb-4 text-[10px] tracking-widest opacity-60">EN / FR</div>
    </aside>
  );
}