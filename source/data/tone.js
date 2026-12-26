// The average colour of each surface, shown until the surface has loaded
export const TONE = {"deimos": "#858585", "jupiter": "#9b9890", "arrokoth": "#6f6f6f", "europa": "#c8b6a2", "ceres": "#727272", "mercury": "#777776", "moon": "#bfb9b6", "phobos": "#727272", "pluto": "#a59e9c", "enceladus": "#b9b8b7", "charon": "#927e6e", "vesta": "#757575", "venus": "#e1d1b5", "ganymede": "#86796b", "earth": "#3e4b5f", "bennu": "#c5c5c5", "mars": "#b57353", "saturn": "#d1b793", "io": "#9c8b57"};
// Surfaces that also have a sharper version, fetched on arrival
export const SHARP = new Set(["ceres", "charon", "earth", "enceladus", "europa", "ganymede", "io", "jupiter", "mars", "mercury", "moon", "pluto", "saturn", "venus", "vesta"]);
// Surfaces with measured heights, and how strongly the sunlight picks them out
export const RELIEF = {"moon": 1.1, "mars": 2.2, "mercury": 1.5};
