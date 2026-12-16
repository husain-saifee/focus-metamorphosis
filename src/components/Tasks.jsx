import React, { useRef, useState } from "react";

/*
  Task checklist component. Users can add tasks, check them off, and remove tasks.
*/
export default function Tasks({ className = "" }) {
  const nextIdRef = useRef(3);
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review math notes", done: false },
    { id: 2, text: "Read history chapter", done: false },
  ]);
  const [draft, setDraft] = useState("");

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

  return (
    <div className={`tasks-panel ${className}`.trim()}>
      <h3>Tasks</h3>
      <ul>
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(t.id)}
              />
              <span>{t.text}</span>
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
      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          aria-label="New task"
          placeholder="Add a focus task..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit">+ Add Task</button>
      </form>
    </div>
  );
}
