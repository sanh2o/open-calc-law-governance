export function compute({ defectRatePct, confidencePct, budgetN }) {
  const p = Math.max(0.001, Math.min(0.5, Number(defectRatePct) / 100));
  const conf = Math.max(0.5, Math.min(0.999, Number(confidencePct) / 100));
  const n = Math.max(1, Math.round(Number(budgetN)));
  const requiredN = Math.ceil(Math.log(1 - conf) / Math.log(1 - p));
  const detectAtBudget = 1 - Math.pow(1 - p, n);
  const missAtBudget = 1 - detectAtBudget;
  return { requiredN, detectAtBudget, missAtBudget, ruleOfThree: Math.ceil(3 / p) };
}
