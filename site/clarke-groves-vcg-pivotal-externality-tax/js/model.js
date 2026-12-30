export function compute({ myVal = 70, othersNet = -40 } = {}) {
  const v = Number.isFinite(Number(myVal)) ? Number(myVal) : 70;
  const o = Number.isFinite(Number(othersNet)) ? Number(othersNet) : -40;
  const totalNet = v + o;
  const withMe = totalNet >= 0 ? 1 : 0;
  const withoutMe = o >= 0 ? 1 : 0;
  const pivotal = withMe !== withoutMe ? 1 : 0;
  const clarkeTax = pivotal ? Math.abs(o) : 0;
  const myPayoff = (withMe ? v : 0) - clarkeTax;
  return { totalNet, pivotal, clarkeTax, myPayoff };
}
