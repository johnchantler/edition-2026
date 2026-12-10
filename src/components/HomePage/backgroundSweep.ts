// Shared between HomeBackground and SweepLink: a link dispatches SWEEP_EVENT, the
// background moves its bands outwards one ring every SWEEP_STEP_MS until only the
// page background is left, and the link navigates once SWEEP_DURATION_MS has passed.
export const SWEEP_EVENT = "home-background:sweep";
export const SWEEP_STEPS = 9;
export const SWEEP_STEP_MS = 60;
export const SWEEP_DURATION_MS = SWEEP_STEPS * SWEEP_STEP_MS;
