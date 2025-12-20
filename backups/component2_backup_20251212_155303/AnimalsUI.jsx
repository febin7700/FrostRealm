"use client";
import React, { useRef, useEffect } from "react";
import { motion as Motion } from "framer-motion";

const animalData = [
  { id: 1, src: "/animals/coywolf.png", name: "CoyWolf", description: "A rare hybrid adapted to snow terrain." },
  { id: 2, url: "/animals/fox.png", name: "Arctic Fox", description: "Built for snow with white fur and tunnels." },
  { id: 3, url: "/animals/eagle.png", name: "Golden Eagle", description: "Mountain hunter with sharp vision." },
  { id: 4, url: "/animals/Harp.png", name: "Harp Seal", description: "Snow-white coat and icy water swimmer." },
  { id: 5, url: "/animals/polarbear.png", name: "Polar Bear", description: "Master of frozen Arctic terrain." },
  { id: 6, url: "/animals/deer.png", name: "Red Deer", description: "Lives along snowy mountain valleys." },
  { id: 7, url: "/animals/hare.png", name: "Snow Hare", description: "Turns pure white in winter for camouflage." },
  { id: 8, url: "/animals/husky.png", name: "Husky", description: "Strong sled dog for snowy mountains." },
  { id: 9, url: "/animals/leopard.png", name: "Snow Leopard", description: "Silent hunter of icy cliffs." },
  { id: 10, url: "/animals/Owl.png", name: "Snowy Owl", description: "Silent flight over snowy plains." },
  { id: 11, url: "/animals/reindeer.png", name: "Reindeer", description: "Arctic wanderer with snowshoe hooves." },
  { id: 12, url: "/animals/Walrus.png", name: "Walrus", description: "Lives on icy Arctic coasts." }
];

export default function AnimalsUI() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-black">
      <div className="mx-auto w-[min(1200px,92%)]">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          WINTER <span className="text-purple-500">ANIMALS</span>
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Discover the incredible wildlife that thrives in the harshest winter conditions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {animalData.map((animal, index) => (
            <Motion.div
              key={animal.id}
              ref={addCard}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 animal-card"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={animal.src || animal.url}
                  alt={animal.name}
                  className="w-full h-full object-cover lazy"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{animal.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{animal.description}</p>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animal-card {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease-out, transform 0.5s ease-out;
        }
        .animal-card.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
