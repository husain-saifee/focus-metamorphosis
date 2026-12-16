import React, { useState, useRef } from "react";
import MetamorphosisCircle from "./MetamorphosisCircle";

/*
  Timer component: shows start/edit/restart buttons and the countdown.
  When running, it displays MetamorphosisCircle with progress.
*/
export default function Timer() {
  const [duration, setDuration] = useState(25 * 60); // default 25 minutes
  const [remaining, setRemaining] = useState(duration);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  function startTimer() {
    setRunning(true);
    timerRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setRunning(false);
          // Trigger session complete (e.g., show congratulations)
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }
  function stopTimer() {
    clearInterval(timerRef.current);
    setRunning(false);
    setRemaining(duration);
  }
  function editTimer(newMinutes) {
    clearInterval(timerRef.current);
    setRunning(false);
    const secs = newMinutes * 60;
    setDuration(secs);
    setRemaining(secs);
  }

  // Format remaining time as MM:SS
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="timer-panel">
      <div className="timer-display">{timeString}</div>
      {!running ? (
        <>
          <button onClick={startTimer}>▶️</button>
          <button
            onClick={() => {
              const newMin = prompt("Set minutes:", minutes);
              if (newMin) editTimer(Number(newMin));
            }}
          >
            ✏️
          </button>
        </>
      ) : (
        <button onClick={stopTimer}>🔄</button>
      )}
      {/* The circular progress meter */}
      <MetamorphosisCircle progress={1 - remaining / duration} />
    </div>
  );
}
