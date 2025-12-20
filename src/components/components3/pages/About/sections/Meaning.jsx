import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Meaning() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(".meaning-word", {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 70%",
      },
      y: 80,
      opacity: 0,
      stagger: 0.2,
    });
  }, []);

  return (
    <section className="meaning" ref={ref}>
      <h2>
        <span className="meaning-word">Hello</span>{" "}
        <span className="meaning-word blk">hikimori</span>
      </h2>
      <p>
        A reinterpretation of the Japanese word “hikikomori” — choosing
        independence, creativity and meaning over conformity.
      </p>
    </section>
  );
}
