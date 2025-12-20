// CategoryButtons.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useNavigate } from "react-router-dom";

export default function CategoryButtons({ categories = ["All", "Adventure", "Events"], selected = "All", onSelect = () => {} }) {
  const wrapRef = useRef(null);
  const btnsRef = useRef([]);
  const navigate = useNavigate();
  btnsRef.current = [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(btnsRef.current, { y: 20, opacity: 0, scale: 0.98, stagger: 0.06, duration: 0.7, ease: "power3.out" });
      btnsRef.current.forEach(btn => {
        btn.addEventListener("mouseenter", () => gsap.to(btn, { y: -6, duration: 0.18 }));
        btn.addEventListener("mouseleave", () => gsap.to(btn, { y: 0, duration: 0.2 }));
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  const addBtn = (el) => {
    if (el && !btnsRef.current.includes(el)) btnsRef.current.push(el);
  };

  const handleNavigation = (category) => {
    if (category === "Events") {
      navigate("/events");
    } else {
      onSelect(category);
    }
  };

  return (
    <div ref={wrapRef} className="relative z-30 mt-6 flex items-center justify-center gap-4 px-4">
      {categories.map((c) => {
        const active = c === selected;
        return (
          <button
            key={c}
            ref={addBtn}
            onClick={() => handleNavigation(c)}
            className={`flex items-center gap-3 px-5 py-2 rounded-full text-sm font-semibold
              ${active ? "bg-white text-black border border-black/10 shadow-[0_8px_20px_rgba(0,0,0,0.18)]" : "bg-white/95 text-black border border-white/20"}
            `}
            aria-pressed={active}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-black mr-1" />
            {c.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
