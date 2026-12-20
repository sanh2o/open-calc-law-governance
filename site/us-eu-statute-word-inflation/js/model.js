export function growthStats(c, { extraDecades = 0 } = {}) {
  const multiple = c.end / c.start;
  const cagrPct = (Math.pow(multiple, 1 / c.years) - 1) * 100;
  const perDecadePct = (Math.pow(multiple, 10 / c.years) - 1) * 100;
  const doublingYrs = Math.log(2) / Math.log(1 + cagrPct / 100);
  const projMult = multiple * Math.pow(1 + cagrPct / 100, extraDecades * 10);
  return { ...c, multiple, cagrPct, perDecadePct, doublingYrs, projMult };
}
