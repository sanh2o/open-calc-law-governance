export function compute({ damagesM, deepFaultPct, primaryAssetsM }) {
  const D = Math.max(0.5, Number(damagesM));
  const f2 = Math.max(0.01, Math.min(0.99, Number(deepFaultPct) / 100));
  const f1 = 1 - f2;
  const A1 = Math.max(0, Number(primaryAssetsM));
  const primaryPays = Math.min(f1 * D, A1);
  const severalPayM = f2 * D;
  const jointPayM = Math.max(severalPayM, D - primaryPays);
  // Modified 50% threshold rule: joint applies only if deep pocket fault >= 50%
  const modified50PayM = f2 >= 0.50 ? jointPayM : severalPayM;
  const overpayMultiple = jointPayM / severalPayM;
  const severalVictimRecovery = (primaryPays + severalPayM) / D;
  return { severalPayM, jointPayM, modified50PayM, overpayMultiple, severalVictimRecovery };
}
