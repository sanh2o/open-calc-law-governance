export function compute({ burden = 150, probPct = 1.0, loss = 25000 } = {}) {
  const B = Math.max(0, Number.isFinite(Number(burden)) ? Number(burden) : 150);
  const p = Math.max(0, Math.min(100, Number.isFinite(Number(probPct)) ? Number(probPct) : 1.0)) / 100;
  const L = Math.max(0, Number.isFinite(Number(loss)) ? Number(loss) : 25000);
  const expectedLoss = p * L;
  const netGap = expectedLoss - B;
  const ratio = expectedLoss > 0 ? B / expectedLoss : 999;
  return { expectedLoss, netGap, ratio, negligent: B < expectedLoss - 1e-12 ? 1 : 0 };
}
