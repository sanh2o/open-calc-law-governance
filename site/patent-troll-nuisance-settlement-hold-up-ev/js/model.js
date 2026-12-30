export function compute({ winProb, damagesK, defCostK }) {
  const p = Math.max(0, Math.min(1, Number(winProb)));
  const D = Math.max(10, Number(damagesK));
  const Cdef = Math.max(0, Number(defCostK));
  const Cpl = 0.25 * Cdef; // asymmetric assertion cost (NPE portfolio reuse)
  const maxSettleDef = p * D + Cdef;
  const minSettlePl = Math.max(0, p * D - Cpl);
  const corridor = maxSettleDef - minSettlePl;
  const midpoint = (maxSettleDef + minSettlePl) / 2;
  const nuisanceShare = Cdef / Math.max(1e-9, maxSettleDef);
  return { maxSettleDef, minSettlePl, corridor, midpoint, nuisanceShare };
}
