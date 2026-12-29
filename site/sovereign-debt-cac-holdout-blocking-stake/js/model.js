export function compute({ seriesCount, supermajPct, haircutPct, debtB }) {
  const M = Math.max(1, Math.round(Number(seriesCount)));
  const q = Math.max(50, Math.min(100, Number(supermajPct))) / 100;
  const h = Math.max(5, Math.min(90, Number(haircutPct))) / 100;
  const D = Math.max(1, Number(debtB));
  // Blocking stake in one series = (1 - q) (or 0.001 for unanimous 100%)
  const singleLimbBlockPct = q >= 0.9999 ? 0.001 : (1 - q);
  const singleSeriesBlockPct = singleLimbBlockPct / M;
  const distressedPrice = 1 - h;
  const capitalNeededM = D * 1000 * singleSeriesBlockPct * distressedPrice;
  const holdoutRoiX = 1 / distressedPrice;
  return { singleSeriesBlockPct, singleLimbBlockPct, capitalNeededM, holdoutRoiX, leverageX: M };
}
