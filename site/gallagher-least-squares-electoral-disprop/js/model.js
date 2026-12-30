export function compute({ winGapPp = 15, secGapPp = -7 } = {}) {
  const g1 = Number.isFinite(Number(winGapPp)) ? Number(winGapPp) : 15;
  const g2 = Number.isFinite(Number(secGapPp)) ? Number(secGapPp) : -7;
  // Conservation requires sum(V_i - S_i) = 0 => third residual absorbs balance
  const g3 = -(g1 + g2) || 0;
  const sumSq = g1 * g1 + g2 * g2 + g3 * g3;
  const lsq = Math.sqrt(0.5 * sumSq);
  const loosemoreHanby = 0.5 * (Math.abs(g1) + Math.abs(g2) + Math.abs(g3));
  return { lsq, loosemoreHanby, thirdGapPp: g3, maxGapPp: Math.max(Math.abs(g1), Math.abs(g2), Math.abs(g3)) };
}
