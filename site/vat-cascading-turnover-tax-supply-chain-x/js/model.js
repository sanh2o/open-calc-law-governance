export function chainTaxes(stages = 5, ratePct = 10, finalPreTax = 100) {
  const r = ratePct / 100;
  const va = finalPreTax / Math.max(1, stages);
  let price = 0, totalTurnoverTax = 0;
  for (let i = 0; i < stages; i++) {
    price += va;
    const tax = price * r;
    totalTurnoverTax += tax;
    price += tax;
  }
  const vatTax = finalPreTax * r;
  return { vatTax, turnoverTax: totalTurnoverTax, effectivePct: (totalTurnoverTax / finalPreTax) * 100, multiplier: totalTurnoverTax / Math.max(1e-9, vatTax) };
}
