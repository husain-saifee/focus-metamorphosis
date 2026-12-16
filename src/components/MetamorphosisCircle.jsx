import React from "react";
import eggImg from "../assets/egg.png";
import caterpillarImg from "../assets/caterpillar.png";
import chrysalisImg from "../assets/chrysalis.png";
import butterflyImg from "../assets/butterfly.png";

const RING_RADIUS = 88;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function getStage(progress) {
  if (progress < 0.33) {
    return { src: eggImg, alt: "Egg stage", label: "Egg" };
  }
  if (progress < 0.66) {
    return { src: caterpillarImg, alt: "Caterpillar stage", label: "Caterpillar" };
  }
  if (progress < 1.0) {
    return { src: chrysalisImg, alt: "Chrysalis stage", label: "Chrysalis" };
  }
  return { src: butterflyImg, alt: "Butterfly!", label: "Butterfly" };
}

/*
  Renders a circular SVG progress ring with metamorphosis stage artwork.
  `progress` is clamped to [0, 1].
*/
export default function MetamorphosisCircle({ progress = 0, className = "" }) {
  const safeProgress = Number.isFinite(progress)
    ? Math.min(1, Math.max(0, progress))
    : 0;
  const percent = Math.round(safeProgress * 100);
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - safeProgress);
  const stage = getStage(safeProgress);

  return (
    <div
      className={`metamorphosis-circle ${className}`.trim()}
      role="progressbar"
      aria-label="Focus metamorphosis progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <svg
        className="progress-ring-svg"
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <circle
          className="progress-track"
          cx="100"
          cy="100"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="10"
        />
        <circle
          className="progress-arc"
          cx="100"
          cy="100"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 100 100)"
        />
      </svg>
      <img src={stage.src} alt={stage.alt} className="stage-image" />
      <span className="stage-label">
        {stage.label} · {percent}%
      </span>
    </div>
  );
}
