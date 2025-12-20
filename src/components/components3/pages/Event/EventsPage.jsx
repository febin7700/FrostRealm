import React from "react";
import SideSocialEvent from "../../SideSocialEvent";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import EventFooter from "../../common/Footer/Footer";

/* ---------------- Animations ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" },
  },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

/* ---------------- Image Card ---------------- */

const ImageCard = ({ image, title }) => {
  return (
    <motion.div
      variants={fadeUp}
      className="relative overflow-hidden group cursor-pointer"
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

      {/* Text */}
      <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition duration-500">
        <h3 className="text-xl font-semibold tracking-wide">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

/* ---------------- Event Page ---------------- */

const EventPage = () => {
  return (
    <div
      className="bg-white text-black"
      style={{
        /* LEFT EMPTY SPACE SYSTEM */
        "--left-space": "clamp(0px, 10vw, 180px)",
      }}
    >
      <SideSocialEvent />

      {/* ================= HERO ================= */}
      <motion.section
        className="relative h-screen"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <img
          src="/images/hero-winter.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Winter"
        />
        <div className="absolute inset-0 bg-black/30" />

        <motion.div
          variants={fadeUp}
          className="relative z-10 h-full flex items-center"
          style={{
            paddingLeft: "var(--left-space)",
            paddingRight: "80px",
          }}
        >
          <h1
            className="text-white text-6xl md:text-7xl font-extrabold uppercase leading-tight opacity-[0.6] tracking-wide ml-3"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Discover Winter <br />
            Packages Never Like <br />
            Before
          </h1>
       

        </motion.div>
         
      </motion.section>

      {/* ================= FOR ADULT ================= */}
      <motion.section
        className="py-28 bg-black text-white relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          paddingLeft: "var(--left-space)",
          paddingRight: "80px",
        }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-4xl font-extrabold uppercase mb-12 tracking-widest ml-4"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          For Adult
        </motion.h2>

        <motion.div
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 ml-20"
        >
          <ImageCard image="/images/adult-1.jpg" title="Snow Cycling" to="/adult/snow-cycling" />
          <ImageCard image="/images/adult-2.jpg" title="Paragliding" to="/adult/paragliding" />
        </motion.div>
        <Link
          to="/adult"
          className="absolute bottom-8 right-8 group inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white text-black shadow-lg hover:translate-x-1 transition-transform"
        >
          <span>View more</span>
          <span className="transform transition-transform duration-200 group-hover:translate-x-2">→</span>
        </Link>
      </motion.section>

      {/* ================= FOR KIDS ================= */}
      <motion.section
        className="py-28 bg-white text-black relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          paddingLeft: "var(--left-space)",
          paddingRight: "80px",
        }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-4xl font-extrabold uppercase mb-12 tracking-widest ml-4"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          For Kids
        </motion.h2>

        <motion.div
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 ml-20"
        >
          <ImageCard image="/images/kid-1.webp" title="Sky Swing" to="/kids/sky-wing"/>
          <ImageCard image="/images/kid-2.webp" title="Rock Climbing" to="/kids/rock-climbing"/>
        </motion.div>
        <Link
          to="/kids"
          className="absolute bottom-8 right-8 group inline-flex items-center gap-3 px-5 py-3 rounded-full bg-black text-white shadow-lg hover:translate-x-1 transition-transform"
        >
          <span>View more</span>
          <span className="transform transition-transform duration-200 group-hover:translate-x-2">→</span>
        </Link>
      </motion.section>

      {/* ================= STAY ================= */}
      <motion.section
        className="py-28 bg-black text-white relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          paddingLeft: "var(--left-space)",
          paddingRight: "80px",
        }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-4xl font-extrabold uppercase mb-12 tracking-widest ml-4"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Better Stay For You
        </motion.h2>

        <motion.div
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 ml-20"
        >
          <ImageCard image="/images/stay-1.webp" title="Luxury Resort" to="/stay/luxury-resort"/>
          <ImageCard image="/images/stay-2.webp" title="Mountain Villa" to="/stay" />
        </motion.div>
        <Link
          to="/stay"
          className="absolute bottom-8 right-8 group inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white text-black shadow-lg hover:translate-x-1 transition-transform"
        >
          <span>View more</span>
          <span className="transform transition-transform duration-200 group-hover:translate-x-2">→</span>
        </Link>
      </motion.section>
      <EventFooter/>
    </div>
  );
};

export default EventPage;
