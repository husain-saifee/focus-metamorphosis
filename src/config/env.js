function parseClampedNumber(raw, fallback, min, max, integer = false) {
  if (raw === undefined || raw === null || raw === "") {
    return fallback;
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return fallback;
  }
  const value = integer ? Math.trunc(num) : num;
  return Math.min(max, Math.max(min, value));
}

function readRuntimeEnv() {
  if (typeof __APP_ENV__ !== "undefined" && __APP_ENV__) {
    return __APP_ENV__;
  }
  if (typeof process !== "undefined" && process.env) {
    return process.env;
  }
  return {};
}

/*
  Reads and validates VITE_* configuration values with safe fallback defaults.
*/
export function getConfig(envOverride) {
  const env = envOverride ?? readRuntimeEnv();
  return {
    defaultFocusMinutes: parseClampedNumber(
      env.VITE_DEFAULT_FOCUS_MINUTES,
      25,
      1,
      180,
      true
    ),
    headTurnThreshold: parseClampedNumber(
      env.VITE_HEAD_TURN_THRESHOLD,
      0.45,
      0.15,
      0.9
    ),
    eyeClosedThreshold: parseClampedNumber(
      env.VITE_EYE_CLOSED_THRESHOLD,
      0.18,
      0.08,
      0.35
    ),
    analysisIntervalMs: parseClampedNumber(
      env.VITE_ANALYSIS_INTERVAL_MS,
      500,
      200,
      5000,
      true
    ),
    notificationTimeoutMs: parseClampedNumber(
      env.VITE_NOTIFICATION_TIMEOUT_MS,
      4000,
      1000,
      30000,
      true
    ),
  };
}
