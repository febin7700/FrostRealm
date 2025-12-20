import React, { useRef, useEffect } from "react";
import { motion as Motion } from "framer-motion";

export default function GalleryUI() {
  const cardsRef = useRef([]);

  const addCard = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const cardV = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="mx-auto w-[min(1200px,92%)]">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          OUR <span className="text-purple-500">GALLERY</span>
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Explore our collection of breathtaking winter moments captured in stunning detail.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Large featured image with lazy loading */}
          <Motion.div
            ref={addCard}
            className="relative rounded-2xl overflow-hidden border border-black/10 shadow-lg gallery-card"
            variants={cardV}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5 }}
          >
            <img
              src="/img/Num1.png"
              alt="Featured gallery image"
              className="w-full h-[50vh] md:h-[65vh] object-cover lazy"
              loading="lazy"
            />

            {/* Vertical CTA */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90">
              <button className="px-6 py-2 rounded-full bg-neutral-900 text-white text-sm tracking-wider shadow-md">
                VIEW MORE
              </button>
            </div>
          </Motion.div>

          {/* Grid of smaller images with lazy loading */}
          {[...Array(9)].map((_, i) => (
            <Motion.div
              key={i}
              ref={addCard}
              className="relative rounded-2xl overflow-hidden border border-black/10 bg-white shadow-lg gallery-card"
              variants={cardV}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <img
                src={`/events/event${i + 1}.png`}
                alt={`Gallery item ${i + 1}`}
                onError={(e) => {
                  const idx = i + 1;
                  const fallback = `/events/event${idx}.svg`;
                  if (e.currentTarget.src.endsWith(`event${idx}.png`)) {
                    e.currentTarget.src = fallback;
                  }
                }}
                className="w-full h-[40vh] object-cover lazy"
                loading="lazy"
              />

              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="bg-gradient-to-b from-black/20 to-black/50 rounded-xl text-white text-center py-3 tracking-wider">
                  VIEW MORE
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .gallery-card {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .gallery-card.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}