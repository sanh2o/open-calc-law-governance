export function linearMonopolySplit(a = 100, c = 20, b = 1) {
  const qComp = Math.max(0, (a - c) / b);
  const qMono = 0.5 * qComp;
  const pMono = 0.5 * (a + c);
  const csComp = 0.5 * (a - c) * qComp;
  const profit = (pMono - c) * qMono;
  const csMono = 0.5 * (a - pMono) * qMono;
  const dwl = 0.5 * (pMono - c) * (qComp - qMono);
  return { qComp, qMono, pMono, csComp, profit, csMono, dwl };
}
export function pvAnnuityFactor(years, discountPct = 5) {
  const r = discountPct / 100;
  if (r <= 0) return years;
  return (1 - Math.pow(1 + r, -years)) / r;
}
