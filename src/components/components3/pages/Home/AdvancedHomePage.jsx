import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./AdvancedHomePage.css";
import useThreeScene from "../../../../Hooks/useThreeScene";
import HoverImage from "./HoverImage";
import EndSection from "./EndSection";
import Footer from "../../common/Footer/Footer";
import SideSocial from "../../SideSocial";

gsap.registerPlugin(ScrollTrigger);

const AdvancedHomePage = () => {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const threeContainerRef = useRef(null);
  const heroTextRef = useRef(null);

  useThreeScene(canvasRef, threeContainerRef);

  useEffect(() => {
    const main = document.querySelector("main");
    if (main) main.scrollTo(0, 0);

    // Parallax animation (no unused variable)
    gsap.to(".hero-bg-video", {
      y: 150,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Text reveal animation (no unused variable)
    gsap.fromTo(
      ".scroll-text-reveal",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: ".work-section",
          start: "top 80%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.killTweensOf("*");
    };
  }, []);

  const handleVideoEnd = async () => {
    const first = document.querySelector(".first-video");
    const second = document.querySelector(".second-video");

    if (first && second && heroTextRef.current) {
      first.style.opacity = 0;
      second.style.opacity = 1;

      try {
        await second.play();
      } catch (e) {
        console.error("Video play failed:", e);
      }

      gsap
        .timeline()
        .to(heroTextRef.current, {
          opacity: 1,
          scale: 0.95,
          duration: 0.8,
          ease: "power3.out",
        })
        .to(
          heroTextRef.current,
          {
            scale: 1.05,
            duration: 0.4,
            yoyo: true,
            repeat: 1,
          },
          "-=0.3"
        );
    }
  };

  return (
    <div className="home-page">
      <div className="three-scene-container" ref={threeContainerRef}>
        <canvas ref={canvasRef} />
      </div>

      <SideSocial />

      <section className="hero-section" ref={heroRef}>
        <div className="hero-background">
          <video
            className="hero-bg-video first-video"
            src="/intro-video.mp4"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
          />

          <video
            className="hero-bg-video second-video"
            src="/hero-bg-video.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <div className="hero-content-center">
          <div
            ref={heroTextRef}
            className="negative-text-wrapper"
            style={{ opacity: 0 }}
          >
            <h1 className="hero-title-negative">
              FROST
              <br />
              REALM
            </h1>
            <p className="hero-subtitle-negative">
              THE PEAK OF ADVENTURE
            </p>
          </div>
        </div>
      </section>

      <section className="work-section container">
        <HoverImage />
        <EndSection />
      </section>

      <Footer />
    </div>
  );
};

export default AdvancedHomePage;
