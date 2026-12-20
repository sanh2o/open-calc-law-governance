export function benchFlow(d, vacPct) {
  const active = d.sanctioned * (1 - vacPct / 100);
  const disposalsYr = active * d.disp_per_seat;
  const netYr = d.filings_yr - disposalsYr; // + means backlog grows
  const yrsToClear = netYr < 0 ? d.pending / (-netYr) : Infinity;
  const ccrPct = (disposalsYr / d.filings_yr) * 100;
  return { vacPct, active, disposalsYr, netYr, yrsToClear, ccrPct };
}
