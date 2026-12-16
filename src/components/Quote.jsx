import React, { useState } from "react";

/*
  Displays motivational quotes deterministically and lets the user cycle to the next quote.
*/
export const QUOTES = [
  "Focus on the journey, not the destination.",
  "Success starts with self-discipline.",
  "The future belongs to those who learn more skills.",
  "You don’t have to be great to start, but you have to start to be great.",
  "Stay hungry, stay foolish.",
];

export default function Quote({ className = "", initialIndex = 0 }) {
  const safeStart =
    Number.isInteger(initialIndex) && initialIndex >= 0
      ? initialIndex % QUOTES.length
      : 0;
  const [index, setIndex] = useState(safeStart);

  function nextQuote() {
    setIndex((prev) => (prev + 1) % QUOTES.length);
  }

  return (
    <div className={`quote ${className}`.trim()}>
      <span className="quote-text">“{QUOTES[index]}”</span>
      <button
        type="button"
        className="quote-next-btn"
        onClick={nextQuote}
        aria-label="Next quote"
        title="Next quote"
      >
        ↻
      </button>
    </div>
  );
}
