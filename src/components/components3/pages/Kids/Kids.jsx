// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import "./Kids.css";

// const fadeUp = {
//   hidden: { opacity: 0, y: 60 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.8 },
//   },
// };

// export default function Kids() {
//   const navigate = useNavigate();

//   return (
//     <section className="kids-wrapper">
//       {/* HERO */}
//       <div className="kids-hero">
//         <img src="/img/kids-hero.jpg" alt="Kids hero" />
//         <div className="kids-hero-text">
//           <h1>
//             FUN WINTER <br />
//             FOR KIDS
//           </h1>
//         </div>
//       </div>

//       <div className="row two light">
//         <KidsCard img="/img/kid1.jpg" navigate={navigate} />
//         <KidsCard img="/img/kid2.png" navigate={navigate} />
//       </div>

//       <div className="row two dark">
//         <KidsCard img="/img/kid3.png" navigate={navigate} />
//         <KidsCard img="/img/kid4.png" navigate={navigate} />
//       </div>
//        <div className="row two light">
//         <KidsCard img="/img/kid5.png" navigate={navigate} />
//         <KidsCard img="/img/kids6.png" navigate={navigate} />
//       </div>

//       <div className="row two dark">
//         <KidsCard img="/img/kids7.png" navigate={navigate} />
//         <KidsCard img="/img/kids8.jpg" navigate={navigate} />
//       </div>
//        <div className="row two light">
//         <KidsCard img="/img/kids9.jpg" navigate={navigate} />
//         <KidsCard img="/img/kids10.jpg" navigate={navigate} />
//       </div>

//       <div className="row two dark">
//         <KidsCard img="/img/kids11.jpg" navigate={navigate} />
//         <KidsCard img="/img/kids12.jpg" navigate={navigate} />
//       </div>
//        <div className="row two light">
//         <KidsCard img="/img/kids13.jpg" navigate={navigate} />
//         <KidsCard img="/img/kids14.jpg" navigate={navigate} />
//       </div>

//     </section>
//   );
// }

// function KidsCard({ img, navigate }) {
//   return (
//     <motion.div
//       className="img-card"
//       variants={fadeUp}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       onClick={() => navigate("/kids")}
//     >
//       <img src={img} alt="" />
//       <div className="overlay" />
//       <div className="card-hover">
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             navigate("/kids");
//           }}
//         >
//           Book Now
//         </button>
//       </div>
//     </motion.div>
//   );
// }



import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { kidsAdventures } from "./KidsData";
import "./Kids.css";

export default function Kids() {
  const navigate = useNavigate();

  return (
    <section className="kids-wrapper">
      {/* HERO */}
      <div className="hero">
        <img
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&h=1080&fit=crop"
          alt="Kids Winter Adventures"
        />
        <div className="hero-text">
          <h1>KIDS WINTER<br />ADVENTURES</h1>
          <p>Magical fun for little explorers</p>
        </div>
      </div>

      {/* GRID */}
      <div className="kids-grid">
        {kidsAdventures.map((item, index) => (
          <motion.div
            key={item.id}
            className="img-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate(`/kids/${item.id}`)}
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
