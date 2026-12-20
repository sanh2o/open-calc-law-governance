export function velocityStats(d, { workDays = null, workHrs = null } = {}) {
  const wd = workDays ?? d.work_days_yr;
  const wh = workHrs ?? d.work_hrs_day;
  const rows = d.clusters.map((c) => ({
    ...c,
    perWorkDay: c.annual_notes / wd,
    perCalDay: c.annual_notes / 365,
  }));
  const totalYr = rows.reduce((a, r) => a + r.annual_notes, 0);
  const perWorkDay = totalYr / wd;
  const perWorkHr = perWorkDay / wh;
  const minsBetween = 60 / Math.max(0.01, perWorkHr);
  return { rows, totalYr, perWorkDay, perWorkHr, minsBetween };
}
