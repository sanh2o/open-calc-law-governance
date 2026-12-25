export function holdoutStats(n, baseVal, assembledVal) {
  const standAloneTotal = n * baseVal;
  const surplus = Math.max(0, assembledVal - standAloneTotal);
  const fairPerPlot = baseVal + surplus / n;
  const lastOwnerMax = baseVal + surplus;
  const captureMultiple = lastOwnerMax / baseVal;
  const fairMultiple = fairPerPlot / baseVal;
  // Probability random independent reservation prices reject assembly
  return { n, baseVal, assembledVal, standAloneTotal, surplus, fairPerPlot, lastOwnerMax, captureMultiple, fairMultiple };
}
export function assemblyProb(n, acceptProb) {
  return Math.pow(acceptProb, n);
}
