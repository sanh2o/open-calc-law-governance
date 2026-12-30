export function compute({ gapK = 40, cHigh = 10, cLow = 20 } = {}) {
  const g = Math.max(5, Number.isFinite(Number(gapK)) ? Number(gapK) : 40);
  const ch = Math.max(1, Number.isFinite(Number(cHigh)) ? Number(cHigh) : 10);
  const cl = Math.max(ch + 0.5, Number.isFinite(Number(cLow)) ? Number(cLow) : 20);
  const eMin = g / cl;
  const eMax = g / ch;
  const minSignalCostK = eMin * ch;
  const deadweightPct = (minSignalCostK / g) * 100;
  return { eMin, eMax, minSignalCostK, deadweightPct };
}
