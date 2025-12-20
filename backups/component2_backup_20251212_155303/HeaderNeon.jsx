// HeaderNeon.jsx
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeaderNeon() {
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const brandRef = useRef(null);
  const headerRef = useRef(null);
  const ENABLE_3D = false;

  useEffect(() => {
    // GSAP title split animation (only TREALM enters)
    const allChars = titleRef.current?.querySelectorAll(".char") || [];
    gsap.set(allChars, { opacity: 1, y: 0 });
    const introChars = titleRef.current?.querySelectorAll(".brand .char") || [];
    gsap.fromTo(introChars, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, stagger: 0.04, duration: 0.8, ease: "power3.out"
    });

    // mouse parallax on title
    const handleMove = (e) => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ry = (e.clientY / window.innerHeight - 0.5) * 8;
      gsap.to(titleRef.current, { x: rx, y: ry, duration: 0.8, ease: "power2.out" });
    };

    window.addEventListener("mousemove", handleMove);

    // fade out title on scroll
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
    }

    // animated gradient sweep over TREALM word
    const trealmWord = titleRef.current?.querySelector(".brand");
    if (trealmWord) {
      gsap.set(trealmWord, { backgroundPosition: "0% 0%", backgroundSize: "200% 100%" });
      gsap.to(trealmWord, {
        backgroundPosition: "200% 0%",
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    // Three.js setup disabled when ENABLE_3D is false
    if (!ENABLE_3D) {
      return () => {
        window.removeEventListener("mousemove", handleMove);
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Reduced Three.js setup for better performance
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Simple geometry for better performance
    const geometry = new THREE.PlaneGeometry(10, 10);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x4c0d75,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    camera.position.z = 5;

    // Optimized animation loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Simplified rotation for better performance
      cube.rotation.x += 0.002;
      cube.rotation.y += 0.003;
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize with debounce for better performance
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }, 100);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <header 
      ref={headerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b0b0f] via-[#1a0b2e] to-[#4c0d75]"
    >
      {/* Reduced Three.js canvas for better performance */}
      {ENABLE_3D && (
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full opacity-30"
        />
      )}
      
      {/* Hero Title */}
      <div 
        ref={titleRef}
        className="relative z-10 text-center px-4"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
          <span className="block text-white opacity-60 mb-2">WELCOME TO</span>
          <span 
            ref={brandRef}
            className="brand block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              backgroundSize: "200% 100%"
            }}
          >
            FROST<span className="text-white">TREALM</span>
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
          Experience the ultimate winter adventure with our premium services and unforgettable journeys.
        </p>
      </div>
    </header>
  );
}