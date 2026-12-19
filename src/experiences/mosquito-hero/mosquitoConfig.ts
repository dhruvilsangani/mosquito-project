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
  repulsionRadius: 0.68,
  repulsionStrength: 8.5,
  returnStrength: 1.5,
  damping: 2.2,
  maxSpeed: 2.4,
  separationRadius: 0.2,
  separationStrength: 0.55,
  entranceSeconds: 0.22,
  clickRippleSeconds: 0.7,
  clickRippleWidth: 0.18,
};

export const mosquitoSwarmPositions = [
  [-0.88, 0.86], [-0.58, 0.75], [-0.2, 0.92], [0.18, 0.78], [0.62, 0.9], [0.9, 0.68],
  [-0.72, 0.48], [-0.34, 0.58], [0.08, 0.46], [0.43, 0.61], [0.78, 0.39], [-0.92, 0.18],
  [-0.55, 0.23], [-0.12, 0.29], [0.28, 0.18], [0.66, 0.24], [0.93, -0.08], [-0.8, -0.16],
  [-0.38, -0.3], [0.04, -0.18], [0.49, -0.27], [0.82, -0.37], [-0.68, -0.52], [-0.22, -0.58],
  [0.22, -0.48], [0.61, -0.63], [0.91, -0.7], [-0.93, -0.82], [-0.48, -0.86], [-0.04, -0.9],
  [0.37, -0.84], [0.76, -0.92], [-0.79, 0.92], [0.94, 0.91], [-0.97, -0.43], [0.98, 0.43],
  [-0.06, 0.68], [0.31, -0.04], [-0.45, -0.02], [0.57, 0.02],
  [-0.92, 0.67], [-0.64, 0.32], [-0.27, 0.85], [0.04, 0.72], [0.48, 0.84], [0.83, 0.76],
  [-0.84, 0.04], [-0.61, -0.25], [-0.25, 0.02], [0.12, 0.04], [0.4, 0.34], [0.73, 0.08],
  [-0.9, -0.67], [-0.57, -0.76], [-0.31, -0.43], [0.02, -0.72], [0.46, -0.8], [0.86, -0.54],
  [-0.02, 0.4], [0.25, -0.66],
] as const;

export const mosquitoSwarmOrientations = [
  -0.32, 0.24, 0.48, -0.18, 0.08, -0.42,
  0.36, -0.06, 0.52, -0.24, 0.18, -0.48,
  0.3, -0.12, 0.44, -0.3, 0.14, -0.44,
  0.22, -0.16, 0.4, -0.38, 0.1, -0.28,
  0.46, -0.08, 0.26, -0.36, 0.12, -0.5,
  -0.2, 0.34, 0.06, -0.4, 0.28, -0.14,
  0.42, -0.26, 0.16, -0.46,
] as const;

export const mosquitoSwarmScale = 0.05;

export const mosquitoScene = {
  cameraZ: 4.45,
  cameraFov: 36,
  maxDpr: 1.4,
} as const;
