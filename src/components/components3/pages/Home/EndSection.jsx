import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* ---------------- Scroll Animation ---------------- */

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
      delay: i * 0.2,
    },
  }),
};

/* ---------------- Card Component ---------------- */

const EndCard = ({ image, index, title, to }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      className="relative h-[400px] w-full overflow-hidden cursor-pointer group"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      custom={index}
      onClick={() => navigate(to)}
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center gap-4"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Text */}
        <span className="text-2xl font-semibold tracking-wide text-white">
          {title}
        </span>

        {/* Arrow */}
        <motion.div
          className="w-[90px] h-[90px] bg-white rounded-full flex items-center justify-center text-4xl"
          initial={{ scale: 0.7 }}
          whileHover={{ scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          ➜
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/* ---------------- End Section ---------------- */

const EndSection = () => {
  return (
    <section className="px-1 py-1 bg-white">
      <div className="grid grid-cols-1 gap-6 md:[grid-template-columns:51.9%_35%]">

        {/* Adult */}
        <div style={{ transform: "translateX(-3px)" }}>
          <EndCard
            image="/img/Book.jpg"
            index={0}
            title="FrostPeak Resorts"
            to="/adult"
          />
        </div>

        {/* Kids */}
        <div style={{ transform: "translateX(-2px)" }}>
          <EndCard
            image="/img/kid.jpg"
            index={1}
            title="FrostPeak Kids"
            to="/kids"
          />
        </div>

      </div>
    </section>
  );
};

export default EndSection;
