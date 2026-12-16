import React, { useState, useEffect } from "react";

/*
  Displays a random motivational quote.  Could cycle every minute or per session.
  Quotes are hardcoded for demo.
*/
const QUOTES = [
  "Focus on the journey, not the destination.",
  "Success starts with self-discipline.",
  "The future belongs to those who learn more skills.",
  "You don’t have to be great to start, but you have to start to be great.",
  "Stay hungry, stay foolish.",
];

export default function Quote() {
  const [quote, setQuote] = useState(QUOTES[0]);
  useEffect(() => {
    const i = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[i]);
  }, []);

  return <div className="quote">“{quote}”</div>;
}
