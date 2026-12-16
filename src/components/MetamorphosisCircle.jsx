import React from "react";
import eggImg from "../assets/egg.png";
import caterpillarImg from "../assets/caterpillar.png";
import chrysalisImg from "../assets/chrysalis.png";
import butterflyImg from "../assets/butterfly.png";

/*
  Renders a circular progress ring with metamorphosis images at keypoints.
  `progress` is a 0-to-1 value. As it increases, we show different stages.
*/
export default function MetamorphosisCircle({ progress }) {
  // Determine stage based on progress
  let stageImg, alt;
  if (progress < 0.33) {
    stageImg = eggImg;
    alt = "Egg stage";
  } else if (progress < 0.66) {
    stageImg = caterpillarImg;
    alt = "Caterpillar stage";
  } else if (progress < 1.0) {
    stageImg = chrysalisImg;
    alt = "Chrysalis stage";
  } else {
    stageImg = butterflyImg;
    alt = "Butterfly!";
  }

  const angle = 360 * progress; // for progress arc

  return (
    <div className="metamorphosis-circle">
      <div className="progress-ring">
        {/* A SVG or CSS-based circular progress could go here */}
        <div
          className="progress-fill"
          style={{ transform: `rotate(${angle}deg)` }}
        ></div>
      </div>
      <img src={stageImg} alt={alt} className="stage-image" />
    </div>
  );
}
