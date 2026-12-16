import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import WebcamFeed from "./components/WebcamFeed";
import Timer from "./components/Timer";
import Tasks from "./components/Tasks";
import Notifications from "./components/Notifications";
import Quote from "./components/Quote";
import MetamorphosisCircle from "./components/MetamorphosisCircle";
import { getConfig } from "./config/env";

/*
  Main application component. Coordinates layout panels, connects timer progress
  to the central MetamorphosisCircle, and routes AI/timer alerts to Notifications.
*/
function App({ initialMinutes }) {
  const config = useMemo(() => getConfig(), []);
  const effectiveMinutes = initialMinutes ?? config.defaultFocusMinutes;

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
      }, config.notificationTimeoutMs);
      timersRef.current.set(id, timeoutId);
    },
    [config.notificationTimeoutMs, dismissNotification]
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
    <div className="app-container" id="main-content">
      <WebcamFeed
        className="top-left"
        onNotify={pushNotification}
        headTurnThreshold={config.headTurnThreshold}
        eyeClosedThreshold={config.eyeClosedThreshold}
        analysisIntervalMs={config.analysisIntervalMs}
      />
      <Timer
        className="top-right"
        initialMinutes={effectiveMinutes}
        onProgressChange={setProgress}
        onComplete={handleTimerComplete}
      />
      <Tasks className="bottom-left" />
      <Quote className="bottom-center" />
      <Notifications
        className="bottom-right"
        messages={messages}
        onDismiss={dismissNotification}
      />
      <MetamorphosisCircle className="center" progress={progress} />
    </div>
  );
}

export default App;
