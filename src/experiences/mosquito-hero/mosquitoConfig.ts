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

export const mosquitoInteraction = {
  repulsionRadius: 0.4,
  repulsionStrength: 2.6,
  returnStrength: 1.5,
  damping: 2.2,
  maxSpeed: 0.82,
  hitPaddingPx: 28,
  disappearSeconds: 0.18,
  respawnSeconds: 3,
  reappearSeconds: 0.22,
};

export const mosquitoSwarmPositions = [
  [-0.55, 0.36], [-0.28, 0.64], [0.08, 0.7], [0.43, 0.53],
  [-0.66, 0.06], [-0.24, 0.23], [0.18, 0.26], [0.65, 0.15],
  [-0.48, -0.48], [-0.12, -0.68], [0.31, -0.58], [0.63, -0.32],
  [-0.08, 0.47], [0.42, 0], [0, -0.16], [-0.46, -0.1], [0.4, -0.2], [-0.25, -0.3],
] as const;

export const mosquitoSwarmOrientations = [
  -0.32, 0.24, 0.48, -0.18, 0.08, -0.42,
  0.36, -0.06, 0.52, -0.24, 0.18, -0.48,
  0.3, -0.12, 0.44, -0.3, 0.14, -0.44,
] as const;

export const mosquitoSwarmScale = 0.15;

export const mosquitoScene = {
  cameraZ: 4.45,
  cameraFov: 36,
  maxDpr: 1.4,
} as const;
