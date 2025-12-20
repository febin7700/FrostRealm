// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import "./Stay.css";

// const fadeUp = {
//   hidden: { opacity: 0, y: 60 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.8, ease: "easeOut" },
//   },
// };

// export default function Stay() {
//   const navigate = useNavigate();

//   return (
//     <section className="stay-wrapper">
//       {/* HERO */}
//       <div className="stay-hero">
//         <img src="/img/stay-hero.jpg" alt="Stay hero" />
//         <div className="stay-hero-text">
//           <h1>
//             LUXURY <br />
//             WINTER STAYS
//           </h1>
//         </div>
//       </div>

//       {/* SECTIONS */}
//       <div className="row two dark">
//         <StayCard img="/img/stay1.jpg" navigate={navigate} />
//         <StayCard img="/img/stay2.jpg" navigate={navigate} />
//       </div>

//       <div className="row two light">
//         <StayCard img="/img/stay3.jpg" navigate={navigate} />
//         <StayCard img="/img/stay4.jpg" navigate={navigate} />
//       </div>

//       <div className="row two dark">
//         <StayCard img="/img/stay5.jpg" navigate={navigate} />
//         <StayCard img="/img/stay6.jpg" navigate={navigate} />
//       </div>
//        <div className="row two dark">
//         <StayCard img="/img/stay7.jpg" navigate={navigate} />
//         <StayCard img="/img/stay8.jpg" navigate={navigate} />
//       </div>

//       <div className="row two light">
//         <StayCard img="/img/stay9.jpg" navigate={navigate} />
//         <StayCard img="/img/stay10.jpg" navigate={navigate} />
//       </div>

//       <div className="row two dark">
//         <StayCard img="/img/stay11.jpg" navigate={navigate} />
//         <StayCard img="/img/stay12.jpg" navigate={navigate} />
//       </div>
//        <div className="row two dark">
//         <StayCard img="/img/stay13.jpg" navigate={navigate} />
//         <StayCard img="/img/stay14.jpg" navigate={navigate} />
//       </div>

//     </section>
//   );
// }

// function StayCard({ img, navigate }) {
//   return (
//     <motion.div
//       className="img-card"
//       variants={fadeUp}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       onClick={() => navigate("/stay")}
//     >
//       <img src={img} alt="" />
//       <div className="overlay" />
//       <div className="card-hover">
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             navigate("/stay");
//           }}
//         >
//           Book Stay
//         </button>
//       </div>
//     </motion.div>
//   );
// }



import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { stayAdventures } from "./StayData";
import "./Stay.css";

export default function Stay() {
  const navigate = useNavigate();

  return (
    <section className="stay-wrapper">
     <section className="stay-wrapper">
  {/* HERO */}
  <div className="hero">
    <video
      className="hero-video"
      src="/stay-pro.mp4"
      autoPlay
      loop
      muted
      playsInline
    />

    <div className="hero-text">
      <h1>
        LUXURY WINTER <br /> STAYS
      </h1>
      <p>Exclusive accommodations for unforgettable nights</p>
    </div>
  </div>
</section>

      {/* GRID */}
      <div className="stay-grid">
        {stayAdventures.map((item, index) => (
          <motion.div
            key={item.id}
            className="img-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate(`/stay/${item.id}`)}
          >
            <img src={item.heroImage} alt={item.title} loading="lazy" />
            <div className="overlay" />
            <div className="card-hover">
              <h3>{item.title}</h3>
              <p>{item.place}</p>
              <button>Explore Stay</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

