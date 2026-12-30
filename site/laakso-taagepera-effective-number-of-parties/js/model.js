export function compute({ top1Pct = 45, top2Pct = 45, othersN = 8 } = {}) {
  const s1 = Math.max(5, Math.min(99, Number.isFinite(Number(top1Pct)) ? Number(top1Pct) : 45));
  const s2 = Math.max(0, Math.min(100 - s1, Number.isFinite(Number(top2Pct)) ? Number(top2Pct) : 45));
  const k = Math.max(1, Math.round(Number.isFinite(Number(othersN)) ? Number(othersN) : 8));
  const rem = Math.max(0, 100 - s1 - s2);
  const p1 = s1 / 100, p2 = s2 / 100, pr = (rem / k) / 100;
  const hhi = p1 * p1 + p2 * p2 + k * pr * pr;
  const enp = 1 / Math.max(1e-9, hhi);
  return { enp, hhiPts: hhi * 10000, rawCount: 2 + (rem > 0 ? k : 0), ratioPct: (enp / (2 + (rem > 0 ? k : 0))) * 100 };
}
