import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HKIThreeLineText() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const words = wrapRef.current.querySelectorAll(".hki-word");

    words.forEach((word) => {
      word.addEventListener("mouseenter", () => {
        gsap.to(words, {
          opacity: 0.22,
          duration: 0.35,
          ease: "power3.out",
        });

        gsap.to(word, {
          opacity: 1,
          duration: 0.25,
          ease: "power3.out",
        });
      });

      word.addEventListener("mouseleave", () => {
        gsap.to(words, {
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
        });
      });
    });
  }, []);

  const lines = [
    "We create vision and meaningful ideas",
    "Deliver creative direction through design motion",
    "Blending technology craft and storytelling",
  ];

  return (
    <div className="hki-three-line" ref={wrapRef}>
      {lines.map((line, i) => (
        <div key={i} className="hki-line">
          {line.split(" ").map((word, j) => (
            <span key={j} className="hki-word">
              {word}&nbsp;
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
