export function complianceShare(fixedCost, staff, revPerStaff = 100000) {
  return fixedCost / (staff * revPerStaff);
}
export function costPerEmployee(fixedCost, staff) {
  return fixedCost / Math.max(1, staff);
}
export function handicapRatio(smallStaff, bigStaff) {
  return bigStaff / Math.max(1, smallStaff);
}
