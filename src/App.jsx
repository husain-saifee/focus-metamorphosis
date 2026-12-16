import React from "react";
import WebcamFeed from "./components/WebcamFeed";
import Timer from "./components/Timer";
import Tasks from "./components/Tasks";
import Notifications from "./components/Notifications";
import Quote from "./components/Quote";
import MetamorphosisCircle from "./components/MetamorphosisCircle";

/*
  Main application component.  Organizes the layout grid and holds shared state
  (if any) for tasks, timer, and AI status.  AI detection results could be lifted
  here if needed, to trigger Notifications, etc.
*/
function App() {
  return (
    <div className="app-container">
      <WebcamFeed className="top-left" />
      <Timer className="top-right" />
      <Tasks className="bottom-left" />
      <Quote className="bottom-center" />
      <Notifications className="bottom-right" />
      <MetamorphosisCircle className="center" />
    </div>
  );
}

export default App;
