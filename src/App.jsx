import React, { useCallback, useEffect, useRef, useState } from "react";
import WebcamFeed from "./components/WebcamFeed";
import Timer from "./components/Timer";
import Tasks from "./components/Tasks";
import Notifications from "./components/Notifications";
import Quote from "./components/Quote";
import MetamorphosisCircle from "./components/MetamorphosisCircle";

const DEFAULT_FOCUS_MINUTES = 25;
const NOTIFICATION_TIMEOUT_MS = 4000;

/*
  Main application shell. Presents a calm, centered focus sanctuary with opt-in
  webcam attention monitoring, synchronized metamorphosis ring, tasks, and toasts.
*/
function App({ initialMinutes = DEFAULT_FOCUS_MINUTES }) {
  const [progress, setProgress] = useState(0);
  const [messages, setMessages] = useState([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef(new Map());

  const dismissNotification = useCallback((id) => {
    const timeoutId = timersRef.current.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      timersRef.current.delete(id);
    }
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  }, []);

  const pushNotification = useCallback(
    ({ type = "info", text }) => {
      if (!text) {
        return;
      }
      const id = nextIdRef.current++;
      setMessages((prev) => {
        const latest = prev[prev.length - 1];
        if (latest && latest.text === text && latest.type === type) {
          return prev;
        }
        return [...prev.slice(-3), { id, type, text }];
      });

      const timeoutId = setTimeout(() => {
        dismissNotification(id);
      }, NOTIFICATION_TIMEOUT_MS);
      timersRef.current.set(id, timeoutId);
    },
    [dismissNotification]
  );

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((timeoutId) => clearTimeout(timeoutId));
      activeTimers.clear();
    };
  }, []);

  const handleTimerComplete = useCallback(() => {
    pushNotification({
      type: "success",
      text: "Focus session complete! Your butterfly has emerged.",
    });
  }, [pushNotification]);

  return (
    <div className="app-shell" id="main-content">
      <header className="top-bar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">FocusMetamorphosis</span>
        </div>
        <WebcamFeed autoStart={false} onNotify={pushNotification} />
      </header>

      <main className="sanctuary">
        <section className="focus-stage" aria-label="Focus session">
          <MetamorphosisCircle progress={progress} />
          <Timer
            initialMinutes={initialMinutes}
            onProgressChange={setProgress}
            onComplete={handleTimerComplete}
          />
        </section>

        <Quote />
        <Tasks />
      </main>

      <Notifications messages={messages} onDismiss={dismissNotification} />
    </div>
  );
}

export default App;
