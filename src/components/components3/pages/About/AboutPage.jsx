// src/components/components3/pages/About/AboutPage.jsx

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const sectionVariant = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] },
  },
};

const letterVariant = {
  hidden: { y: "100%", opacity: 0 },
  show: (i) => ({
    y: "0%",
    opacity: 1,
    transition: {
      delay: i * 0.04,
      duration: 0.7,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

const AboutPage = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const renderTitle = (text) => (
    <motion.h1
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.7 }}
      className="text-[8vw] leading-none tracking-tight uppercase font-light"
    >
      <span className="block overflow-hidden">
        {text.split("").map((ch, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterVariant}
            className="inline-block"
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </motion.h1>
  );

  return (
    <div ref={ref} className="min-h-screen bg-[#f5f5f2] text-[#111111]">
      {/* ================= HERO ================= */}
      <section className="relative h-screen px-10 pt-16 overflow-hidden">
        <motion.div style={{ y: titleY }} className="max-w-6xl mx-auto">
          {renderTitle("Successful of")}
          {renderTitle("FROST REALM")}
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          className="absolute right-[10%] top-1/3 w-[340px] rotate-[-3deg] shadow-2xl overflow-hidden rounded-[18px]"
        >
          <motion.img
            src="/images/history-hero.jpg"
            alt="Frost Realm History"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl mt-16 text-[1.2rem] leading-relaxed tracking-[0.08em] uppercase"
        >
          A world where winter becomes luxury.
          Ice, light, and silence unite to create the timeless experience of
          Frost Realm.
        </motion.p>
      </section>

      {/* ================= STORY ================= */}
      <section className="relative max-w-6xl mx-auto py-32 px-10 border-t border-[#d5d4d0]/70">
        <motion.p
          className="text-sm tracking-[0.35em] uppercase mb-4"
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.35em" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          The story began
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl leading-tight font-light"
          variants={sectionVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          A vision born from northern legends, reimagining winter as an immersive
          luxury realm shaped by ice, light, and atmosphere.
        </motion.h2>

        <div className="mt-24 grid md:grid-cols-2 gap-20">
          {/* LEFT CONTENT */}
          <motion.div
            variants={sectionVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="space-y-6"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#777]">
              The Beginning
            </p>

            <h3 className="text-2xl font-medium tracking-wide">
              The Birth of Frost Realm
            </h3>

            <p className="text-[0.98rem] leading-relaxed text-[#555]">
              Frost Realm was imagined as a sanctuary beyond seasons — where ice
              becomes architecture, silence becomes luxury, and winter is
              transformed into an unforgettable sensory experience.
            </p>

            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase cursor-pointer"
            >
              <span>Enter the realm</span>
              <span className="h-px w-10 bg-[#111]" />
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            variants={sectionVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="relative"
          >
            <motion.img
              src="/images/history-1886.jpg"
              alt="Frost Realm Origins"
              className="w-full rounded-[22px] shadow-xl object-cover"
              whileHover={{ scale: 1.02, rotate: -0.3 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            />
            <div className="absolute -left-10 -bottom-10 w-32 h-32 border border-[#d5d4d0]/80 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* ================= CUSTOMERS ================= */}
      <section className="max-w-6xl mx-auto py-24 px-10 border-t border-[#d5d4d0]/70">
        <motion.p
          className="text-sm tracking-[0.35em] uppercase mb-4"
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.35em" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Our guests
        </motion.p>

        <motion.h2
          className="text-3xl md:text-4xl leading-tight font-light mb-10"
          variants={sectionVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          Chosen by explorers, dreamers, and those who seek rare winter
          experiences.
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {[
            "/images/customer-1.jpg",
            "/images/customer-2.jpg",
            "/images/customer-3.jpg",
            "/images/customer-4.jpg",
            "/images/customer-5.jpg",
            "/images/customer-6.jpg",
          ].map((src, index) => (
            <motion.div
              key={index}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e7e6e2]"
              variants={sectionVariant}
              whileHover={{
                y: -6,
                scale: 1.02,
                boxShadow: "0 22px 60px rgba(0,0,0,0.18)",
              }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              <motion.img
                src={src}
                alt={`Frost Realm Experience ${index + 1}`}
                className="w-full h-full object-cover"
                initial={{ scale: 1.05, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.08,
                  ease: [0.19, 1, 0.22, 1],
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
