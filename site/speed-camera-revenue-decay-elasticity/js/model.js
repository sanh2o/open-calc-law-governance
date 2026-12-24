export function violationRate(month, v0 = 0.12, vFloor = 0.025, lam = 0.12) {
  return vFloor + (Math.max(vFloor, v0) - vFloor) * Math.exp(-Math.max(0.01, lam) * Math.max(0, month));
}
export function monthlyFineRev(month, carsPerDay = 20000, fine = 80, lam = 0.12) {
  return carsPerDay * violationRate(month, 0.12, 0.025, lam) * fine * 30;
}
