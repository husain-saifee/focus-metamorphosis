function toPoint(raw) {
  if (Array.isArray(raw)) {
    return { x: raw[0], y: raw[1] };
  }
  if (raw && typeof raw.x === "number" && typeof raw.y === "number") {
    return raw;
  }
  return null;
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/*
  Vertical-to-horizontal eye aspect ratio (EAR).
  Values below ~0.18 typically indicate closed eyelids or squinting.
*/
export function eyeAspectRatio(outer, inner, upper, lower) {
  const horiz = distance(outer, inner);
  if (horiz <= 1e-6) {
    return 0;
  }
  return distance(upper, lower) / horiz;
}

/*
  Normalized horizontal offset of nose tip relative to face width [0..1+].
  0 means centered; > 0.45 indicates the head is turned away from center.
*/
export function headTurnOffset(nose, leftEdge, rightEdge) {
  const halfWidth = Math.abs(rightEdge.x - leftEdge.x) / 2;
  if (halfWidth <= 1e-6) {
    return 0;
  }
  const midX = (leftEdge.x + rightEdge.x) / 2;
  return Math.abs(nose.x - midX) / halfWidth;
}

/*
  Evaluates detected face landmarks for attention/focus signals:
  - absent: no face detected
  - away: head turned noticeably left/right
  - drowsy: both eyes closed below EAR threshold
  - focused: face centered with eyes open
*/
export function analyzeFaceFocus(faces, options = {}) {
  const headTurnThreshold = options.headTurnThreshold ?? 0.45;
  const eyeClosedThreshold = options.eyeClosedThreshold ?? 0.18;

  if (!Array.isArray(faces) || faces.length === 0) {
    return {
      status: "absent",
      alert: {
        type: "error",
        text: "No face detected! Stay in frame to keep focusing.",
      },
    };
  }

  const face = faces[0];
  const rawPoints = face?.keypoints || face?.scaledMesh;
  if (!Array.isArray(rawPoints) || rawPoints.length < 468) {
    return { status: "focused", alert: null };
  }

  const nose = toPoint(rawPoints[1]);
  const leftEdge = toPoint(rawPoints[234]);
  const rightEdge = toPoint(rawPoints[454]);

  const rightOuter = toPoint(rawPoints[33]);
  const rightInner = toPoint(rawPoints[133]);
  const rightUpper = toPoint(rawPoints[159]);
  const rightLower = toPoint(rawPoints[145]);

  const leftInner = toPoint(rawPoints[362]);
  const leftOuter = toPoint(rawPoints[263]);
  const leftUpper = toPoint(rawPoints[386]);
  const leftLower = toPoint(rawPoints[374]);

  if (
    !nose ||
    !leftEdge ||
    !rightEdge ||
    !rightOuter ||
    !rightInner ||
    !rightUpper ||
    !rightLower ||
    !leftInner ||
    !leftOuter ||
    !leftUpper ||
    !leftLower
  ) {
    return { status: "focused", alert: null };
  }

  if (headTurnOffset(nose, leftEdge, rightEdge) > headTurnThreshold) {
    return {
      status: "away",
      alert: {
        type: "warning",
        text: "Please face the screen to stay focused!",
      },
    };
  }

  const rightEAR = eyeAspectRatio(rightOuter, rightInner, rightUpper, rightLower);
  const leftEAR = eyeAspectRatio(leftOuter, leftInner, leftUpper, leftLower);
  const avgEAR = (rightEAR + leftEAR) / 2;

  if (avgEAR < eyeClosedThreshold) {
    return {
      status: "drowsy",
      alert: {
        type: "warning",
        text: "Stay alert! Eyes appear closed.",
      },
    };
  }

  return { status: "focused", alert: null };
}
