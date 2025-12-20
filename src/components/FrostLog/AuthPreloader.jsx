import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence as AnimatePresenceComponent } from 'framer-motion';

const AuthPreloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 30 + 10; // Increase speed

      if (p >= 100) {
        p = 100;
        clearInterval(interval);

        // Significantly reduce delays for better performance
        setTimeout(() => setDone(true), 100); // Reduced from 400ms to 100ms
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 200); // Reduced from 1100ms to 200ms
      }

      setProgress(Math.floor(p));
    }, 50); // Increased update frequency for smoother animation

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresenceComponent>
      {!done && (
        <Motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          className="fixed inset-0 z-[9999] bg-gradient-to-br from-[#1a0b2e] to-black flex items-center justify-center overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute inset-0">
            {/* Animated Floating Particles */}
            {[...Array(15)].map((_, i) => (
              <Motion.div
                key={i}
                className="absolute w-2 h-2 bg-purple-500/30 rounded-full"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                }}
                animate={{
                  y: [null, Math.random() * window.innerHeight],
                  x: [null, Math.random() * window.innerWidth],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
            ))}
            
            {/* Central Glow */}
            <Motion.div
              initial={{ scale: 0.8, opacity: 0.3 }}
              animate={{ scale: 1.2, opacity: 0.6 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
            />
          </div>

          {/* Center Content */}
          <div className="relative flex flex-col items-center z-[10] select-none">
            {/* FROST REALM Logo */}
            <Motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-tech font-black text-5xl text-transparent bg-clip-text bg-gradient-to-b from-[#e8dcc0] via-[#c6a87c] to-[#8a6e3e] tracking-widest mb-8"
            >
              FROST REALM
            </Motion.h1>

            {/* Loading Text */}
            <Motion.h2
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-white text-2xl font-tech tracking-widest mb-12"
            >
              AUTHENTICATING
            </Motion.h2>

            {/* Progress Bar Container */}
            <div className="w-80 h-2 bg-gray-800/50 rounded-full overflow-hidden mb-6">
              <Motion.div
                className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Percentage Counter */}
            <Motion.p
              key={progress}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-white/80 font-tech text-xl"
            >
              {progress}%
            </Motion.p>
          </div>
        </Motion.div>
      )}
    </AnimatePresenceComponent>
  );
};

export default AuthPreloader;