export function compute({ pie = 100, d1 = 40, d2 = 10 } = {}) {
  const P = Math.max(20, Number.isFinite(Number(pie)) ? Number(pie) : 100);
  const a = Math.max(0, Number.isFinite(Number(d1)) ? Number(d1) : 40);
  const b = Math.max(0, Number.isFinite(Number(d2)) ? Number(d2) : 10);
  const surplus = Math.max(0, P - a - b);
  const x1 = a + 0.5 * surplus;
  const x2 = b + 0.5 * surplus;
  return { x1, x2, surplus, share1Pct: (x1 / P) * 100 };
}
