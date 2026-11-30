// On trial: changed by the development panel, to become constants.
export const DEFAULTS = {
  thinColor: "var(--color-ink)",
  thinOpacity: 0.36,
  thinWeight: 1,
  thickColor: "var(--color-ink)",
  thickOpacity: 0.36,
  thickWeight: 2,
  thickEvery: 5,
  levels: 34,
  speed: 0.03,
  hillHeight: 1.1,
  hillSlope: 2.2,
  scale: 1,
  largeWaves: 0.55,
  mediumWaves: 0.22,
  smallWaves: 0.07,
  riseHeight: 0.34,
  riseRadius: 170,
  followTime: 220,
  presenceTime: 420,
  portraitX: 0.24,
  portraitY: 0.42,
  portraitSolid: 68,
  contactX: 0.6,
  contactY: 0.55,
  contactSolid: 45,
};

export type Settings = typeof DEFAULTS;

export const settings: Settings = { ...DEFAULTS };
