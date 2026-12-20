export function formGrowth(forms, { extraScheduleMin = 0 } = {}) {
  return forms.map((f) => {
    const pageMult = f.pages_new / Math.max(1, f.pages_old);
    const schedMult = f.schedules_new / Math.max(1, f.schedules_old);
    const estMins = f.mins_per_return + f.schedules_new * extraScheduleMin;
    return { ...f, pageMult, schedMult, estMins };
  });
}
export function totalBloatStats(forms) {
  const rows = formGrowth(forms);
  const avgPageMult = rows.reduce((a, r) => a + r.pageMult, 0) / rows.length;
  return { rows, avgPageMult, maxPages: Math.max(...rows.map((r) => r.pages_new)) };
}
