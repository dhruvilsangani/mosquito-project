export const mosquitoColors = {
  body: "#4b5542",
  bodyShadow: "#30382d",
  bodyLight: "#748064",
  wing: "#cbd5b6",
  eye: "#222820",
  accent: "#d8f344",
} as const;

export const mosquitoMotion = {
  hoverHeight: 0.045,
  hoverSpeed: 1.45,
  bodyRoll: 0.045,
  bodyYaw: 0.065,
  wingSpeed: 235,
  wingAmplitude: 0.38,
  antennaSway: 0.035,
  legSway: 0.018,
  abdomenSway: 0.025,
} as const;

export const mosquitoScene = {
  cameraZ: 4.45,
  cameraFov: 36,
  maxDpr: 1.4,
} as const;
