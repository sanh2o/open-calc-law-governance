export function compute({ years = 20, targetPv = 100, discPct = 5 } = {}) {
  const T = Math.max(1, Math.min(100, Number(years) || 20));
  const V = Math.max(10, Number(targetPv) || 100);
  const r = Math.max(0.01, Math.min(0.15, (Number(discPct) || 5) / 100));
  // Annuity factor PV of $1/yr for T years: A = (1 - exp(-rT)) / r
  const ann = (1 - Math.exp(-r * T)) / r;
  // Required annual profit flow pi = V / A (proxy for breadth markup)
  const annualProfit = V / ann;
  // Convex DWL flow proportional to pi^2 (normalized coeff k = 0.04)
  const annualDwl = 0.04 * annualProfit * annualProfit;
  const totalPvDwl = annualDwl * ann;
  return { annFactor: ann, annualProfit, annualDwl, totalPvDwl };
}
