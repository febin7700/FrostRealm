// src/components/components3/pages/Adult/AdultDetails.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { adultData } from "./adultData";
import "./AdultDetails.css";

export default function AdultDetails() {
  const { id } = useParams();
  const data = adultData.find((x) => x.id === id);
  const [activeImg, setActiveImg] = useState(0);

  if (!data) return null;

  return (
    <section className="details-wrapper">
      {/* LEFT IMAGE SECTION */}
      <div className="details-left">
        <img src={data.images[activeImg]} alt="" className="main-img" />
        <div className="thumbs">
          {data.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              onClick={() => setActiveImg(i)}
              className={activeImg === i ? "active" : ""}
            />
          ))}
        </div>
      </div>

      {/* RIGHT DETAILS CARD */}
      <div className="details-right">
        <h2>{data.title}</h2>
        <p className="place">{data.place}</p>

        <div className="rating">
          ⭐ {data.rating} / 5
        </div>

        <div className="price">
          ${data.price} <span>per person</span>
        </div>

        <div className="plans">
          {data.plans.map((p) => (
            <div key={p.type} className="plan">
              <span>{p.type}</span>
              <strong>${p.price}</strong>
              <a href={p.link} target="_blank" rel="noreferrer">
                View Deal
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
