export function hamilton(pops, seats) {
  const tot = pops.reduce((s, x) => s + x, 0);
  const quotas = pops.map(p => (p / tot) * seats);
  const base = quotas.map(q => Math.floor(q));
  let rem = seats - base.reduce((s, x) => s + x, 0);
  const order = quotas.map((q, i) => ({ i, frac: q - Math.floor(q) })).sort((a, b) => b.frac - a.frac || a.i - b.i);
  const out = [...base];
  for (let k = 0; k < rem; k++) out[order[k].i] += 1;
  return out;
}
export function webster(pops, seats) {
  const out = new Array(pops.length).fill(0);
  for (let k = 0; k < seats; k++) {
    let best = 0, bestQ = -1;
    for (let i = 0; i < pops.length; i++) {
      const q = pops[i] / (2 * out[i] + 1);
      if (q > bestQ + 1e-12) { bestQ = q; best = i; }
    }
    out[best] += 1;
  }
  return out;
}
