import React from "react";

/*
  Translucent notification overlay.  Messages (warnings or congrats) can be shown here.
  In production we might manage notifications via state/context. For simplicity, 
  we assume a notification system populates messages into this component.
*/
export default function Notifications() {
  // Example static messages array; in reality, this might be in state or context.
  const messages = [
    //{ type: 'warning', text: 'Please sit up straight!' },
    //{ type: 'error', text: 'No face detected!' },
    //{ type: 'success', text: 'Great job!' }
  ];

  return (
    <div className="notifications">
      {messages.map((msg, idx) => (
        <div key={idx} className={`notification ${msg.type}`}>
          {msg.text}
        </div>
      ))}
    </div>
  );
}
