import React, { useEffect, useState } from "react";

const MIN_MINUTES = 1;
const MAX_MINUTES = 180;

function clampMinutes(value) {
  const num = Number(value);
  return Number.isInteger(num) && num >= MIN_MINUTES && num <= MAX_MINUTES
    ? num
    : 25;
}

/*
  Timer component: provides start, pause, reset, and validated duration editing.
  Reports normalized [0, 1] progress and completion events to parent components.
*/
export default function Timer({
  className = "",
  initialMinutes = 25,
  onProgressChange,
  onComplete,
}) {
  const safeInitialSeconds = clampMinutes(initialMinutes) * 60;
  const [duration, setDuration] = useState(safeInitialSeconds);
  const [remaining, setRemaining] = useState(safeInitialSeconds);
  const [running, setRunning] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draftMinutes, setDraftMinutes] = useState(
    String(safeInitialSeconds / 60)
  );
  const [editError, setEditError] = useState("");

  useEffect(() => {
    if (!running) {
      return undefined;
    }
    const id = setInterval(() => {
      setRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && remaining === 0) {
      setRunning(false);
      onComplete?.();
    }
  }, [running, remaining, onComplete]);

  useEffect(() => {
    const progress = duration > 0 ? 1 - remaining / duration : 0;
    onProgressChange?.(Math.min(1, Math.max(0, progress)));
  }, [remaining, duration, onProgressChange]);

  function startTimer() {
    if (remaining === 0) {
      setRemaining(duration);
    }
    setEditing(false);
    setEditError("");
    setRunning(true);
  }

  function pauseTimer() {
    setRunning(false);
  }

  function resetTimer() {
    setRunning(false);
    setRemaining(duration);
  }

  function openEditor() {
    setRunning(false);
    setDraftMinutes(String(Math.round(duration / 60)));
    setEditError("");
    setEditing(true);
  }

  function handleSaveDuration(event) {
    event.preventDefault();
    const parsed = Number(draftMinutes.trim());
    if (
      !Number.isInteger(parsed) ||
      parsed < MIN_MINUTES ||
      parsed > MAX_MINUTES
    ) {
      setEditError(
        `Enter a duration between ${MIN_MINUTES} and ${MAX_MINUTES} minutes.`
      );
      return;
    }
    const secs = parsed * 60;
    setRunning(false);
    setDuration(secs);
    setRemaining(secs);
    setEditError("");
    setEditing(false);
  }

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className={`timer-panel ${className}`.trim()}>
      <div className="timer-display" aria-live="off">
        {timeString}
      </div>
      <div className="timer-controls">
        {!running ? (
          <button type="button" onClick={startTimer} aria-label="Start timer">
            ▶️
          </button>
        ) : (
          <button type="button" onClick={pauseTimer} aria-label="Pause timer">
            ⏸️
          </button>
        )}
        <button type="button" onClick={resetTimer} aria-label="Reset timer">
          🔄
        </button>
        <button type="button" onClick={openEditor} aria-label="Edit duration">
          ✏️
        </button>
      </div>
      {editing && (
        <form className="timer-editor" noValidate onSubmit={handleSaveDuration}>
          <label htmlFor="timer-minutes-input">Minutes</label>
          <input
            id="timer-minutes-input"
            type="number"
            min={MIN_MINUTES}
            max={MAX_MINUTES}
            value={draftMinutes}
            onChange={(e) => setDraftMinutes(e.target.value)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
          {editError && (
            <div className="form-error" role="alert">
              {editError}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
