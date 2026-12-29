export function compute({ profitM, homeTaxPct, havenTaxPct, frictionGamma }) {
  const pi = Math.max(10, Number(profitM));
  const tH = Math.max(0, Math.min(0.6, Number(homeTaxPct) / 100));
  const tL = Math.max(0, Math.min(0.6, Number(havenTaxPct) / 100));
  const g = Math.max(0.1, Number(frictionGamma));
  const wedge = Math.max(0, tH - tL);
  // Hines-Rice convex shifting cost C(s) = 0.5 * g * s^2 * pi => optimal s* = min(1, wedge / g)
  const shiftShare = Math.min(1, wedge / g);
  const shiftedProfitM = pi * shiftShare;
  const homeRevLostM = shiftedProfitM * tH;
  const netArbitrageM = pi * (wedge * shiftShare - 0.5 * g * shiftShare * shiftShare);
  const effTaxRate = tH - (wedge * shiftShare);
  return { shiftShare, shiftedProfitM, homeRevLostM, netArbitrageM, effTaxRate };
}
