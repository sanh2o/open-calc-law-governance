# Results — Borda Count Clone Manipulation: How Losing Decoys Steal Elections

When Candidate A holds 60% vs. B's 40%, B loses 1-on-1 by 20 points. Add just 1 losing clone of B (ranked right behind B by B's voters and right behind A by A's voters), and B's Borda score leaps +0.20 pts ahead of A — while 2 clones overturn even a 70/30 landslide with zero new voters!

- Study ID: Tier 3 #1101 (borda-count-clone-spoiler-manipulation)
- Bundled hub: sanh2o/open-calc-law-governance
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes A-voters rank B strictly above B's clones; reversed clone ordering weakens manipulation.
- Ignores ballot-exhaustion or truncated rankings used in partial Borda rules.
