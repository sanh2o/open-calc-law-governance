export function compute({ d1 = 0.90, d2 = 0.90 } = {}) {
  const a = Math.max(0.05, Math.min(0.99, Number.isFinite(Number(d1)) ? Number(d1) : 0.90));
  const b = Math.max(0.05, Math.min(0.99, Number.isFinite(Number(d2)) ? Number(d2) : 0.90));
  const p1Share = ((1 - b) / (1 - a * b)) * 100;
  const p2Share = 100 - p1Share;
  const firstMoverEdge = p1Share - (100 - ((1 - a) / (1 - a * b)) * 100);
  return { p1Share, p2Share, firstMoverEdge, gapPp: p1Share - p2Share };
}
