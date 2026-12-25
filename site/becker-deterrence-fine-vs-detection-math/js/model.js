export function expectedFine(p, fine) {
  return p * fine;
}
export function breakEvenFine(gain, p) {
  return gain / Math.max(1e-4, p);
}
export function deters(gain, p, fine) {
  return expectedFine(p, fine) >= gain;
}
