// Schwarzschild radius r_s = 2GM / c^2, plus a plain-language comparison.
const G = 6.674e-11;          // m^3 kg^-1 s^-2
const C = 299792458;          // m / s
const M_SUN = 1.989e30;       // kg
const EARTH_R = 6371;         // km
const SUN_R = 695700;         // km
const AU = 149597871;         // km
const PLUTO_AU = 39.5;

export function schwarzschildKm(solarMasses) {
  return (2 * G * solarMasses * M_SUN) / (C * C) / 1000;
}

const round = (x) => (x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toPrecision(2));

export function formatKm(km) {
  if (km < 1e6) return `${round(km)} km`;
  if (km < 1e9) return `${round(km / 1e6)} million km`;
  return `${round(km / 1e9)} billion km`;
}

export function compare(km) {
  if (km < 100) return 'Small enough to fit inside a city.';
  if (km < EARTH_R) return 'Smaller than Earth.';
  if (km < SUN_R) return `About ${round(km / EARTH_R)} times Earth's radius.`;
  if (km < AU) return `About ${round(km / SUN_R)} times the Sun's radius.`;
  const au = km / AU;
  const base = `About ${round(au)} times the distance from Earth to the Sun`;
  return au > PLUTO_AU ? `${base}, wider than Pluto's orbit.` : `${base}.`;
}
