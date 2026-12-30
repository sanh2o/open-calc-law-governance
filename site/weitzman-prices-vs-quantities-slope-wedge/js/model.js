export function compute({ macSlope, mdSlope, costSigma }) {
  const c = Math.max(1, Number(macSlope));
  const b = Number(mdSlope); // negative = steepening marginal damage
  const s = Math.max(0, Number(costSigma));
  const absB = Math.abs(b);
  const rawDelta = (s * s / (2 * c * c)) * (c + b);
  const delta = rawDelta === 0 ? 0 : rawDelta; // >0 => tax wins; <0 => cap wins
  const ratio = c / Math.max(0.01, absB);
  const taxLoss = (s * s) / (2 * c);
  const capLoss = (s * s * absB) / (2 * c * c);
  return { delta, ratio, taxLoss, capLoss };
}
