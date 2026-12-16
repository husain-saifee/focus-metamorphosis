import React, { useRef, useEffect, useState } from "react";
// Import the FaceMesh model from TensorFlow.js
import * as facemesh from "@tensorflow-models/facemesh";
import "@tensorflow/tfjs-backend-webgl";

/*
  Shows webcam video and runs face/pose detection to monitor focus.
  This component requests camera access, sets up the TensorFlow model,
  and analyzes frames in a loop. It might call a callback or set global
  state for "attention lost" or "posture warning".
*/
export default function WebcamFeed() {
  const videoRef = useRef(null);
  const [model, setModel] = useState(null);

  // Load the FaceMesh model on mount
  useEffect(() => {
    async function loadModel() {
      const loadedModel = await facemesh.load();
      setModel(loadedModel);
    }
    loadModel();

    // Setup video streaming
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => {
        console.error("Error accessing webcam:", err);
      });
  }, []);

  // Analyze the video frame periodically
  useEffect(() => {
    let animationFrameId;
    async function detectFrame() {
      if (model && videoRef.current && videoRef.current.readyState === 4) {
        // Estimate faces in the video frame
        const faces = await model.estimateFaces(videoRef.current);
        if (faces.length > 0) {
          // We have a face; extract landmarks
          const keypoints = faces[0].scaledMesh; // 468 landmarks:contentReference[oaicite:14]{index=14}
          // Example: Calculate head orientation or eye closure for attention
          // (This is placeholder logic; real code would analyze the keypoints.)
          // e.g., if nose tip is far from center of camera frame => turned head
          // if eye landmarks suggest closed eyes => doze off
          // Set state or call functions based on those conditions.
        } else {
          // No face detected: user is absent or obscured
          // Trigger "absent" warning in Notifications
        }
      }
      animationFrameId = requestAnimationFrame(detectFrame);
    }
    detectFrame();
    return () => cancelAnimationFrame(animationFrameId);
  }, [model]);

  return (
    <div className="webcam-feed">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        width={200}
        height={150}
      />
      {/* Optionally overlay facial landmarks or detection boxes */}
    </div>
  );
}
