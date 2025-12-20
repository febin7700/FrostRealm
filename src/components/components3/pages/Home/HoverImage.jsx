import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function HoverImage() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="relative w-[1030px] h-[520px] overflow-hidden cursor-pointer group"
      onClick={() => navigate("/stay")}
    >
      {/* Image */}
      <img
        src="/img/for.jpg"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        alt="FrostPeak Resorts"
      />

      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-black/30 flex items-center justify-center"
      >
        {/* Center text (above arrow) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex flex-col items-center text-white">
            
            {/* Optional arrow icon (above text) */}
            <svg
              className="mb-6"
              width="24"
              height="14"
              viewBox="0 0 24 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              
              <path
                d="M1 7H23M17 1L23 7L17 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            
          </div>
        </div>
<span className="text-2xl font-semibold  text-white">
              FrostPeak Resorts
            </span>
        {/* Circle Arrow */}
        <motion.div
          initial={{ scale: 0.6 }}
          whileHover={{ scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-[90px] h-[90px] bg-white rounded-full flex items-center justify-center text-4xl"
        >
          ➜
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
