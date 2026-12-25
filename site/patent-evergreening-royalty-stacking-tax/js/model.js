export function royaltyStack(n, rate) {
  const additive = n * rate;
  const effective = 1 - Math.pow(1 - rate, n);
  const netRetained = 1 - effective;
  return { n, rate, additive, effective, netRetained };
}
