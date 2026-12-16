import React, { useEffect, useRef, useState } from "react";
import * as faceLandmarksDetection from "@tensorflow-models/face-landmarks-detection";
import "@tensorflow/tfjs-backend-webgl";
import { analyzeFaceFocus } from "../utils/focusDetector";

const STATUS_LABELS = {
  idle: "Camera off",
  initializing: "Starting camera...",
  ready: "Loading AI...",
  focused: "Focused",
  away: "Looking away",
  drowsy: "Eyes closed",
  absent: "No face detected",
  unavailable: "Camera unavailable",
  denied: "Camera permission denied",
  "model-error": "AI unavailable",
};

async function defaultCreateDetector() {
  return faceLandmarksDetection.createDetector(
    faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh,
    {
      runtime: "tfjs",
      maxFaces: 1,
      refineLandmarks: false,
    }
  );
}

/*
  Opt-in webcam focus monitor using TensorFlow.js face landmarks.
  Stays quiet when disabled so the workspace remains uncluttered.
*/
export default function WebcamFeed({
  className = "",
  onFocusChange,
  onNotify,
  detectorLoader = defaultCreateDetector,
  analysisIntervalMs = 500,
  autoStart = true,
  headTurnThreshold = 0.45,
  eyeClosedThreshold = 0.18,
}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const detectorRef = useRef(null);
  const lastAlertRef = useRef({ status: null, time: 0 });
  const badStreakRef = useRef(0);
  const onFocusChangeRef = useRef(onFocusChange);
  const onNotifyRef = useRef(onNotify);
  const detectorLoaderRef = useRef(detectorLoader);

  onFocusChangeRef.current = onFocusChange;
  onNotifyRef.current = onNotify;
  detectorLoaderRef.current = detectorLoader;

  const [enabled, setEnabled] = useState(autoStart);
  const [status, setStatus] = useState(autoStart ? "initializing" : "idle");

  useEffect(() => {
    onFocusChangeRef.current?.(status);
  }, [status]);

  useEffect(() => {
    if (!enabled) {
      setStatus("idle");
      return undefined;
    }

    let cancelled = false;
    let intervalId = null;

    function stopStream() {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }

    async function startMonitoring() {
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== "function"
      ) {
        if (!cancelled) {
          setStatus("unavailable");
        }
        return;
      }

      setStatus("initializing");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStatus("ready");
      } catch (err) {
        if (!cancelled) {
          const message =
            err?.name === "NotAllowedError" ||
            /denied|permission/i.test(err?.message || "")
              ? "Camera permission denied. Enable camera access to use AI focus tracking."
              : `Camera error: ${err?.message || "Unable to access webcam."}`;
          setStatus("denied");
          onNotifyRef.current?.({ type: "warning", text: message });
        }
        return;
      }

      try {
        const detector = await detectorLoaderRef.current();
        if (cancelled) {
          detector?.dispose?.();
          return;
        }
        detectorRef.current = detector;
      } catch {
        if (!cancelled) {
          setStatus("model-error");
        }
        return;
      }

      intervalId = setInterval(async () => {
        if (
          cancelled ||
          !detectorRef.current ||
          !videoRef.current ||
          videoRef.current.readyState < 2
        ) {
          return;
        }
        try {
          const faces = await detectorRef.current.estimateFaces(videoRef.current, {
            flipHorizontal: false,
            staticImageMode: false,
          });
          if (cancelled) {
            return;
          }
          const result = analyzeFaceFocus(faces, {
            headTurnThreshold,
            eyeClosedThreshold,
          });
          setStatus(result.status);

          if (result.alert) {
            badStreakRef.current += 1;
            const now = Date.now();
            const isNewWarning =
              lastAlertRef.current.status !== result.status ||
              now - lastAlertRef.current.time >= 5000;
            if (badStreakRef.current >= 2 && isNewWarning) {
              lastAlertRef.current = { status: result.status, time: now };
              onNotifyRef.current?.(result.alert);
            }
          } else {
            badStreakRef.current = 0;
          }
        } catch {
          // Ignore transient frame estimation errors during teardown
        }
      }, analysisIntervalMs);
    }

    startMonitoring();

    return () => {
      cancelled = true;
      if (intervalId) {
        clearInterval(intervalId);
      }
      stopStream();
      if (detectorRef.current) {
        detectorRef.current.dispose?.();
        detectorRef.current = null;
      }
    };
  }, [enabled, analysisIntervalMs, headTurnThreshold, eyeClosedThreshold]);

  const statusLabel = STATUS_LABELS[status] || status;
  const showVideo =
    enabled && status !== "unavailable" && status !== "denied";
  const toggleLabel = !enabled
    ? "Enable Camera"
    : status === "unavailable" || status === "denied"
      ? "Turn Off"
      : "Pause Camera";

  return (
    <div className={`webcam-feed ${className}`.trim()}>
      <div className="webcam-pill">
        <span className={`status-dot dot-${status}`} aria-hidden="true" />
        <span className={`webcam-status status-${status}`} role="status">
          {statusLabel}
        </span>
        <button
          type="button"
          className="btn btn-chip webcam-toggle-btn"
          onClick={() => setEnabled((prev) => !prev)}
        >
          {toggleLabel}
        </button>
      </div>
      {showVideo && (
        <video
          ref={videoRef}
          className="webcam-preview"
          autoPlay
          muted
          playsInline
          width={160}
          height={120}
        />
      )}
    </div>
  );
}
