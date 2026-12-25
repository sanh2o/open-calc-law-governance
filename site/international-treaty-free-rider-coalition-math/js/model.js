export function treatyStats(n, b, c) {
  const socialBenefit = n * b;
  const efficient = socialBenefit > c;
  const selfInterest = b >= c;
  const minCoalition = Math.ceil(c / b);
  const freeRiderGap = c - b;
  const fullCoopPayoff = n * b - c;
  return { n, b, c, socialBenefit, efficient, selfInterest, minCoalition, freeRiderGap, fullCoopPayoff };
}
export function coalitionPayoff(k, b, c) {
  return { member: k * b - c, defector: k * b };
}
