export function compute({ taxRatePct, exitElasticity, serviceReturn }) {
  const t = Math.max(0.01, Math.min(0.5, Number(taxRatePct) / 100));
  const eta = Math.max(0.5, Number(exitElasticity));
  const ret = Math.max(0, Math.min(1, Number(serviceReturn)));
  const netWedge = t * (1 - ret); // uncompensated tax burden driving exit
  const retainedBase = Math.exp(-eta * netWedge);
  const revIndex = 100 * t * retainedBase;
  const peakRatePct = (100 / Math.max(1e-9, eta * Math.max(0.05, 1 - ret)));
  const baseLossPct = 1 - retainedBase;
  return { retainedBase, revIndex, peakRatePct: Math.min(100, peakRatePct), baseLossPct };
}
