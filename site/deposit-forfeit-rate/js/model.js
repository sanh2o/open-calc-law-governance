export function summarizeElections(elections, { depositRs = 25000 } = {}) {
  return elections.map((e) => {
    const kept = e.candidates - e.forfeited;
    const forfeitPct = (e.forfeited / e.candidates) * 100;
    const keptPct = 100 - forfeitPct;
    const approxForfeitCr = (e.forfeited * depositRs) / 1e7;
    return { ...e, kept, forfeitPct, keptPct, approxForfeitCr };
  });
}
export function electionOverview(elections, opts = {}) {
  const rows = summarizeElections(elections, opts);
  const peak = rows.reduce((a, b) => a.forfeitPct > b.forfeitPct ? a : b);
  const latest = rows[rows.length - 1];
  return { rows, peak, latest, first: rows[0] };
}
