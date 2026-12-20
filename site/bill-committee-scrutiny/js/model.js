export function scrutinySummary(terms) {
  const rows = terms.map((t) => ({ ...t, skippedPct: 100 - t.referred_pct }));
  const peak = rows.reduce((a, b) => a.referred_pct > b.referred_pct ? a : b);
  const latest = rows[rows.length - 1];
  return { rows, peak, latest, dropPp: peak.referred_pct - latest.referred_pct, ratioPeakToLatest: peak.referred_pct / latest.referred_pct };
}
