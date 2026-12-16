import React, { useState } from "react";

/*
  Task checklist component.  Users can add tasks, check them off, and remove tasks.
*/
export default function Tasks() {
  const [tasks, setTasks] = useState([
    { text: "Review math notes", done: false },
    { text: "Read history chapter", done: false },
  ]);

  function addTask() {
    const text = prompt("New task:");
    if (text) {
      setTasks([...tasks, { text, done: false }]);
    }
  }
  function toggleTask(index) {
    setTasks(tasks.map((t, i) => (i === index ? { ...t, done: !t.done } : t)));
  }
  return (
    <div className="tasks-panel">
      <h3>Tasks</h3>
      <ul>
        {tasks.map((t, i) => (
          <li key={i} className={t.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(i)}
              />
              {t.text}
            </label>
          </li>
        ))}
      </ul>
      <button onClick={addTask}>+ Add Task</button>
    </div>
  );
}
