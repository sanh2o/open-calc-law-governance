export function compute({ energyCost = 40, capCostK = 120, peakHours = 1000 } = {}) {
  const b = Math.max(5, Number(energyCost) || 40);
  const beta = Math.max(10, Number(capCostK) || 120) * 1000; // $/MW-yr
  const h = Math.max(100, Math.min(4380, Number(peakHours) || 1000));
  const peakPrice = b + beta / h;
  const offPeakPrice = b;
  const ratio = peakPrice / offPeakPrice;
  const capAdder = beta / h;
  return { peakPrice, offPeakPrice, capAdder, ratio };
}
