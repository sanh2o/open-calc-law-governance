export function americanEV(p, stake = 50, feeEach = 20) {
  return p * stake - feeEach;
}
export function englishEV(p, stake = 50, feeEach = 20) {
  return p * stake - (1 - p) * (2 * feeEach);
}
export function breakEvenProb(stake = 50, feeEach = 20, rule = 'english') {
  if (rule === 'american') return feeEach / Math.max(1e-9, stake);
  return (2 * feeEach) / Math.max(1e-9, stake + 2 * feeEach);
}
