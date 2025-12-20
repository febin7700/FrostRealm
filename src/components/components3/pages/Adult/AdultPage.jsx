// src/components/components3/pages/Adult/AdultPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { adultAdventures } from "./adultData";
import "./AdultPage.css";

export default function AdultPage() {
  const navigate = useNavigate();

  return (
    <section className="adult-wrapper">
      {/* HERO */}
      <div className="hero">
  <video
    className="hero-video"
    autoPlay
    loop
    muted
    playsInline
  >
    <source
      src="/adult-pro.mp4"
      type="video/mp4"
    />
  </video>

  <div className="hero-text">
    <h1>ADULT WINTER<br />ADVENTURES</h1>
    <p>Extreme thrills for grown-up explorers</p>
  </div>
</div>

      {/* GRID */}
      <div className="adult-grid">
        {adultAdventures.map((item, index) => (
          <motion.div
            key={item.id}
            className="img-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate(`/adult/${item.id}`)}
          >
            <img src={item.heroImage} alt={item.title} loading="lazy" />
            <div className="overlay" />
            <div className="card-hover">
              <h3>{item.title}</h3>
              <p>{item.place}</p>
              <button>Explore Adventure</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
