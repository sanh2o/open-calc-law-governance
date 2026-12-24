export function wordsSpoken(hours, wpm = 140) {
  return Math.max(0, hours) * 60 * Math.max(60, wpm);
}
export function novelEquiv(words) {
  return words / 80000;
}
export function vocalCyclesMillions(hours, f0Hz = 120, voicedFrac = 0.5) {
  return (Math.max(0, hours) * 3600 * voicedFrac * f0Hz) / 1e6;
}
export function kcalStanding(hours, kcalPerH = 120) {
  return Math.max(0, hours) * kcalPerH;
}
