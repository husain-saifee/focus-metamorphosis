import React from "react";

/*
  Translucent notification overlay. Renders active alerts and supports dismissal.
*/
export default function Notifications({
  messages = [],
  onDismiss,
  className = "",
}) {
  return (
    <div
      className={`notifications ${className}`.trim()}
      aria-live="polite"
      aria-relevant="additions removals"
    >
      {messages.map((msg, idx) => (
        <div
          key={msg.id ?? idx}
          role="status"
          className={`notification ${msg.type || "info"}`}
        >
          {msg.text}
          {onDismiss && (
            <button
              type="button"
              className="notification-dismiss"
              onClick={() => onDismiss(msg.id ?? idx)}
              aria-label={`Dismiss ${msg.text}`}
            >
              ×
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
