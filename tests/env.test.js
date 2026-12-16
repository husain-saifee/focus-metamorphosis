import { getConfig } from "../src/config/env";

describe("env config", () => {
  test("returns safe defaults when env vars are missing", () => {
    const cfg = getConfig({});
    expect(cfg).toEqual({
      defaultFocusMinutes: 25,
      headTurnThreshold: 0.45,
      eyeClosedThreshold: 0.18,
      analysisIntervalMs: 500,
      notificationTimeoutMs: 4000,
    });
  });

  test("clamps out-of-range and ignores invalid env values", () => {
    const cfg = getConfig({
      VITE_DEFAULT_FOCUS_MINUTES: "999",
      VITE_HEAD_TURN_THRESHOLD: "not-a-number",
      VITE_EYE_CLOSED_THRESHOLD: "0.01",
      VITE_ANALYSIS_INTERVAL_MS: "1000",
      VITE_NOTIFICATION_TIMEOUT_MS: "60000",
    });
    expect(cfg).toEqual({
      defaultFocusMinutes: 180,
      headTurnThreshold: 0.45,
      eyeClosedThreshold: 0.08,
      analysisIntervalMs: 1000,
      notificationTimeoutMs: 30000,
    });
  });
});
