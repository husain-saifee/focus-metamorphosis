import React, { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "focusmetamorphosis.tasks.v1";

const DEFAULT_TASKS = [
  { id: 1, text: "Review math notes", done: false },
  { id: 2, text: "Read history chapter", done: false },
];

function loadInitialTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TASKS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return DEFAULT_TASKS;
    }
    return parsed
      .filter((t) => t && typeof t.text === "string" && t.text.trim() !== "")
      .map((t, index) => ({
        id: Number.isFinite(Number(t.id)) ? Number(t.id) : index + 1,
        text: t.text.trim(),
        done: Boolean(t.done),
      }));
  } catch {
    return DEFAULT_TASKS;
  }
}

/*
  Calm task checklist with safe localStorage persistence.
*/
export default function Tasks({ className = "" }) {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const nextIdRef = useRef(
    Math.max(0, ...tasks.map((t) => Number(t.id) || 0)) + 1
  );
  const [draft, setDraft] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota/restriction errors cleanly
    }
  }, [tasks]);

  function handleAddTask(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) {
      return;
    }
    const id = nextIdRef.current++;
    setTasks((prev) => [...prev, { id, text, done: false }]);
    setDraft("");
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <section
      className={`tasks-panel ${className}`.trim()}
      aria-label="Focus tasks"
    >
      <div className="tasks-header">
        <h3>Tasks</h3>
        <span className="tasks-count">
          {doneCount} of {tasks.length} done
        </span>
      </div>

      {tasks.length === 0 ? (
        <p className="tasks-empty">
          No tasks yet. Add one below to set your intention.
        </p>
      ) : (
        <ul className="tasks-list">
          {tasks.map((t) => (
            <li key={t.id} className={`task-item ${t.done ? "done" : ""}`.trim()}>
              <label className="task-label">
                <input
                  className="task-checkbox"
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t.id)}
                />
                <span className="task-text">{t.text}</span>
              </label>
              <button
                type="button"
                className="task-remove-btn"
                onClick={() => removeTask(t.id)}
                aria-label={`Remove ${t.text}`}
                title={`Remove ${t.text}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          className="task-input"
          aria-label="New task"
          placeholder="Add a focus task..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" className="btn btn-secondary" aria-label="Add task">
          Add
        </button>
      </form>
    </section>
  );
}
