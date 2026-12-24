export function annualWedge(turnoverM, lowPct, highPct) {
  return Math.max(0, turnoverM) * 1e6 * (Math.max(0, highPct - lowPct) / 100);
}
export function litigationEv(turnoverM, lowPct, highPct, years = 3, pWin = 0.6, legalFee = 250000) {
  return annualWedge(turnoverM, lowPct, highPct) * Math.max(1, years) * Math.max(0, Math.min(1, pWin)) - legalFee;
}
