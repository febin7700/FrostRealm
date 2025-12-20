import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Logos() {
  useEffect(() => {
    gsap.to(".logo-row", {
      xPercent: -50,
      scrollTrigger: {
        trigger: ".logos",
        scrub: true,
        start: "top bottom",
        end: "bottom top",
      },
    });
  }, []);

  return (
    <section className="logos">
      <h3>Worldwide Class Recognition</h3>
      <div className="logo-row">
        <div className="logo">Awwwards</div>
        <div className="logo">Adobe</div>
        <div className="logo">Webby</div>
        <div className="logo">FWA</div>
      </div>
    </section>
  );
}
