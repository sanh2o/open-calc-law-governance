// Linear marginal abatement cost MAC(q) = b * q, external damage D = 100 $/t
export function abatementQ(tax, slope = 2) {
  return tax / slope; // t abated
}
export function netWelfareGain(tax, damage = 100, slope = 2) {
  const q = abatementQ(tax, slope);
  // Benefit = damage * q, Cost = 0.5 * slope * q^2
  return damage * q - 0.5 * slope * q * q;
}
export function shareOfMaxGain(tax, damage = 100) {
  const r = tax / damage;
  return 2 * r - r * r; // exact 1 - (1 - t/D)^2!
}
