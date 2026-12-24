export function cleanChainPct(linksN, errorPct = 2) {
  return Math.pow(1 - Math.max(0, Math.min(0.5, errorPct / 100)), Math.max(1, linksN)) * 100;
}
export function defectChancePct(linksN, errorPct = 2) {
  return 100 - cleanChainPct(linksN, errorPct);
}
