export function compute({ myNet, othersNet }) {
  const v = Number(myNet), o = Number(othersNet);
  const totalWithMe = v + o;
  const buildWith = totalWithMe >= 0 ? 1 : 0;
  const buildWithout = o >= 0 ? 1 : 0;
  const pivotal = buildWith !== buildWithout ? 1 : 0;
  const clarkeTax = pivotal ? Math.abs(o) : 0;
  const myUtility = (buildWith ? v : 0) - clarkeTax;
  return { totalWithMe, buildWith, pivotal, clarkeTax, myUtility };
}
