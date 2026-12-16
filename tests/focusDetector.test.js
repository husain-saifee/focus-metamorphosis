import {
  analyzeFaceFocus,
  eyeAspectRatio,
  headTurnOffset,
} from "../src/utils/focusDetector";

function buildMockKeypoints({
  noseX = 100,
  leftX = 40,
  rightX = 160,
  eyeOpenRatio = 0.3,
} = {}) {
  const pts = Array.from({ length: 468 }, () => ({ x: 100, y: 100, z: 0 }));
  pts[1] = { x: noseX, y: 110, z: 0 };
  pts[234] = { x: leftX, y: 110, z: 0 };
  pts[454] = { x: rightX, y: 110, z: 0 };

  const eyeWidth = 20;
  const halfOpen = (eyeOpenRatio * eyeWidth) / 2;

  // Right eye
  pts[33] = { x: 60, y: 80, z: 0 };
  pts[133] = { x: 80, y: 80, z: 0 };
  pts[159] = { x: 70, y: 80 - halfOpen, z: 0 };
  pts[145] = { x: 70, y: 80 + halfOpen, z: 0 };

  // Left eye
  pts[362] = { x: 120, y: 80, z: 0 };
  pts[263] = { x: 140, y: 80, z: 0 };
  pts[386] = { x: 130, y: 80 - halfOpen, z: 0 };
  pts[374] = { x: 130, y: 80 + halfOpen, z: 0 };

  return pts;
}

describe("focusDetector", () => {
  test("computes eye aspect ratio and head turn offset accurately", () => {
    const ear = eyeAspectRatio(
      { x: 0, y: 10 },
      { x: 20, y: 10 },
      { x: 10, y: 7 },
      { x: 10, y: 13 }
    );
    expect(ear).toBeCloseTo(0.3, 5);

    const centered = headTurnOffset(
      { x: 100, y: 100 },
      { x: 40, y: 100 },
      { x: 160, y: 100 }
    );
    expect(centered).toBeCloseTo(0, 5);

    const turned = headTurnOffset(
      { x: 145, y: 100 },
      { x: 40, y: 100 },
      { x: 160, y: 100 }
    );
    expect(turned).toBeCloseTo(0.75, 5);
  });

  test("returns absent error when no faces are detected", () => {
    const res = analyzeFaceFocus([]);
    expect(res.status).toBe("absent");
    expect(res.alert).toEqual({
      type: "error",
      text: expect.stringMatching(/no face detected/i),
    });
  });

  test("returns focused when centered with open eyes", () => {
    const keypoints = buildMockKeypoints({ noseX: 100, eyeOpenRatio: 0.32 });
    const res = analyzeFaceFocus([{ keypoints }]);
    expect(res).toEqual({ status: "focused", alert: null });
  });

  test("returns away warning when head is turned past threshold", () => {
    const keypoints = buildMockKeypoints({ noseX: 145, eyeOpenRatio: 0.32 });
    const res = analyzeFaceFocus([{ keypoints }]);
    expect(res.status).toBe("away");
    expect(res.alert.type).toBe("warning");
  });

  test("returns drowsy warning when eyes are closed past threshold", () => {
    const keypoints = buildMockKeypoints({ noseX: 100, eyeOpenRatio: 0.08 });
    const res = analyzeFaceFocus([{ keypoints }]);
    expect(res.status).toBe("drowsy");
    expect(res.alert.type).toBe("warning");
  });
});
