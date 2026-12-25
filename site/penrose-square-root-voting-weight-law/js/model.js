export function pivotProb(pop) {
  return Math.sqrt(2 / (Math.PI * Math.max(1, pop)));
}
export function weightRatio(popA, popB, exponent = 0.5) {
  return Math.pow(popA / popB, exponent);
}
export function citizenPowerRatio(popA, popB, exponent = 0.5) {
  // Small vs large citizen power normalized; 1.0 = exact Penrose equality
  const wA = Math.pow(popA, exponent), wB = Math.pow(popB, exponent);
  const pA = wA / Math.sqrt(popA), pB = wB / Math.sqrt(popB);
  return pA / pB;
}
