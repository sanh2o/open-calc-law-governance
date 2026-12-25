export function cubeRootSeats(pop) {
  return Math.cbrt(Math.max(1, pop));
}
export function loadMetrics(pop, seats) {
  const s = Math.max(1, seats);
  const votersPerRep = pop / s;
  const pairLinks = (s * (s - 1)) / 2;
  const ideal = cubeRootSeats(pop);
  return { ideal, ratio: s / ideal, votersPerRep, pairLinks };
}
