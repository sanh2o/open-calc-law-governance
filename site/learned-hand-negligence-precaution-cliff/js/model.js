export function compute({ burden, probPct, loss }) {
  const B = Math.max(0, Number(burden));
  const P = Math.max(0, Math.min(100, Number(probPct))) / 100;
  const L = Math.max(0, Number(loss));
  const expectedLoss = P * L;
  const netSocialSaving = expectedLoss - B;
  const ratioPLtoB = B > 0 ? expectedLoss / B : Infinity;
  const negligent = B < expectedLoss ? 1 : 0;
  return { expectedLoss, netSocialSaving, ratioPLtoB, negligent };
}
