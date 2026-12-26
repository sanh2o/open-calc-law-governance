export function loosemoreHanby(pop, seats) {
  const pSum = pop.reduce((a, b) => a + b, 0);
  const sSum = seats.reduce((a, b) => a + b, 0);
  let sumAbs = 0, maxR = 0, minR = Infinity;
  for (let i = 0; i < pop.length; i++) {
    const ps = pop[i] / pSum, ss = seats[i] / sSum;
    sumAbs += Math.abs(ss - ps);
    const ratio = ps > 0 ? ss / ps : 0;
    if (ratio > maxR) maxR = ratio;
    if (ratio < minR) minR = ratio;
  }
  return { index: 0.5 * sumAbs, maxMinRatio: minR > 0 ? maxR / minR : Infinity };
}
