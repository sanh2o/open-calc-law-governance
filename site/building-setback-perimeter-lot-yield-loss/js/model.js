export function compute({ lotW, lotD, sideSet, frSet }) {
  const W = Math.max(5, Number(lotW));
  const D = Math.max(8, Number(lotD));
  const sS = Math.max(0, Number(sideSet));
  const sFR = Math.max(0, Number(frSet));
  const lotAreaM2 = W * D;
  const effW = Math.max(0, W - 2 * sS);
  const effD = Math.max(0, D - 2 * sFR);
  const buildAreaM2 = effW * effD;
  const coveragePct = (buildAreaM2 / lotAreaM2) * 100;
  const lostPct = 100 - coveragePct;
  // Merging 2 identical adjacent lots side-by-side removes 2 internal side setbacks
  const mergedAreaM2 = Math.max(0, 2 * W - 2 * sS) * effD;
  const mergeGainPct = buildAreaM2 > 0 ? ((mergedAreaM2 / (2 * buildAreaM2)) - 1) * 100 : 0;
  return { lotAreaM2, buildAreaM2, coveragePct, lostPct, mergeGainPct };
}
