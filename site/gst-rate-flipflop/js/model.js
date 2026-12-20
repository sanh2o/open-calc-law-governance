export function summarizeChurn(items) {
  return items.map((x) => {
    const start = x.rates[0];
    const curr = x.rates[x.rates.length - 1];
    const swingPp = Math.max(...x.rates) - Math.min(...x.rates);
    const totalChanges = x.changes;
    return { ...x, start, curr, swingPp, totalChanges };
  });
}
export function totalChurnStats(items) {
  const rows = summarizeChurn(items);
  return {
    rows,
    itemCount: rows.length,
    totalChanges: rows.reduce((a, r) => a + r.totalChanges, 0),
    maxSwingPp: Math.max(...rows.map((r) => r.swingPp)),
    avgChanges: rows.reduce((a, r) => a + r.totalChanges, 0) / Math.max(1, rows.length),
  };
}
