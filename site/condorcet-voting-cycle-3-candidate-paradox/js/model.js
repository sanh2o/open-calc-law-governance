export function pairwiseMargins(abc, bca, cab) {
  const tot = Math.max(1e-9, abc + bca + cab);
  return {
    ab: (abc + cab - bca) / tot,
    bc: (abc + bca - cab) / tot,
    ca: (bca + cab - abc) / tot,
  };
}
export function condorcetResult(abc, bca, cab) {
  const m = pairwiseMargins(abc, bca, cab);
  if (m.ab > 0 && m.ca < 0) return { winner: 'A', cycle: false, margins: m };
  if (m.ab < 0 && m.bc > 0) return { winner: 'B', cycle: false, margins: m };
  if (m.bc < 0 && m.ca > 0) return { winner: 'C', cycle: false, margins: m };
  const cycle = (m.ab > 0 && m.bc > 0 && m.ca > 0) || (m.ab < 0 && m.bc < 0 && m.ca < 0);
  return { winner: null, cycle, margins: m };
}
