export const BRACKETS = [
  { upTo: 15000, rate: 0.00 },
  { upTo: 50000, rate: 0.10 },
  { upTo: 100000, rate: 0.20 },
  { upTo: Infinity, rate: 0.30 },
];
export function progressiveTax(income, brackets = BRACKETS) {
  let prev = 0, tax = 0, marginal = 0;
  for (const br of brackets) {
    if (income > prev) {
      const slice = Math.min(income, br.upTo) - prev;
      tax += slice * br.rate;
      marginal = br.rate;
    }
    prev = br.upTo;
  }
  const effective = income > 0 ? tax / income : 0;
  return { income, tax, net: income - tax, effective, marginal };
}
