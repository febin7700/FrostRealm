import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current.children,
      { y: 120, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out",
      }
    );
  }, []);

  return (
    <section className="hero">
      <h1 ref={titleRef}>
        <span>What</span>
        <span className="blk">does</span>
        <span className="serif">Hello</span>
        <span className="serif">Hikimori</span>
        <span className="blk">mean?</span>
      </h1>
    </section>
  );
}
