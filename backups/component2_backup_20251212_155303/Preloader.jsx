"use client";
import { useState, useEffect, useRef } from "react";
import { motion as Motion, AnimatePresence as AnimatePresenceComponent } from "framer-motion";
import { gsap } from "gsap";

export default function Preloader({ onComplete = () => {} }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const parallaxRef = useRef(null);

  // -----------------------------------------------------
  // KINETIC PROGRESS SIMULATION
  // -----------------------------------------------------
  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 20 + 10; // Increase speed

      if (p >= 100) {
        p = 100;
        clearInterval(interval);

        // Reduce delays significantly for better performance
        setTimeout(() => setDone(true), 100); // Reduced from 400ms to 100ms
        setTimeout(onComplete, 200); // Reduced from 1100ms to 200ms
      }

      setProgress(Math.floor(p));
    }, 70); // Increased update frequency for smoother animation
  }, [onComplete]);

  // -----------------------------------------------------
  // GSAP PARALLAX MOUSE EFFECT
  // -----------------------------------------------------
  useEffect(() => {
    const el = parallaxRef.current;

    const handleMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) * 0.02;
      const y = (clientY - window.innerHeight / 2) * 0.02;

      gsap.to(el, {
        x,
        y,
        duration: 0.8, // Reduced duration for more responsive feel
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <AnimatePresenceComponent>
      {!done && (
        <Motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }} // Reduced exit duration
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* ----------------------------------------------------- */}
          {/* PARALLAX LAYER GROUP */}
          {/* ----------------------------------------------------- */}
          <div ref={parallaxRef} className="absolute inset-0 pointer-events-none">
            {/* Neon Blur Shape */}
            <Motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }} // Reduced duration
              className="absolute top-[20%] left-[10%] w-[45vw] h-[30vh] bg-blue-500/20 blur-[100px] rounded-full"
            />

            {/* Pink Blur Shape */}
            <Motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 0.35, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }} // Reduced duration and delay
              className="absolute bottom-[15%] right-[8%] w-[35vw] h-[30vh] bg-pink-500/20 blur-[80px] rounded-full"
            />

            {/* Animated Floating Bar */}
            <Motion.div
              initial={{ x: "-150%" }}
              animate={{ x: "150%" }}
              transition={{
                duration: 2.0, // Reduced from 3.2s to 2.0s
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-1/2 w-[70vw] h-[12vh] bg-white/10 blur-3xl rotate-[12deg]"
            />
          </div>

          {/* ----------------------------------------------------- */}
          {/* CENTER CONTENT  */}
          {/* ----------------------------------------------------- */}
          <div className="relative flex flex-col items-center z-[10] select-none">
            
            {/* Kinetic LOADING Text */}
            <Motion.h1
              initial={{ opacity: 0, y: 20, letterSpacing: "0.2em" }}
              animate={{
                opacity: 1,
                y: 0,
                letterSpacing: "0.5em",
              }}
              transition={{ duration: 0.5 }} // Reduced from 1s to 0.5s
              className="text-white text-5xl font-extrabold tracking-[0.4em]"
            >
              LOADING
            </Motion.h1>

            {/* Animated underline */}
            <Motion.div
              initial={{ width: "0%" }}
              animate={{ width: "70%" }}
              transition={{ duration: 0.8, ease: "easeOut" }} // Reduced from 1.2s to 0.8s
              className="h-[2px] bg-white/40 mt-3"
            />

            {/* Percentage Counter */}
            <Motion.p
              key={progress}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }} // Reduced from 0.3s to 0.2s
              className="text-white/60 text-xl mt-8"
            >
              {progress}%
            </Motion.p>
          </div>
        </Motion.div>
      )}
    </AnimatePresenceComponent>
  );
}