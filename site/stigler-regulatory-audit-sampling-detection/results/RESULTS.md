# Results — Regulatory Audit Sample Sizing: How Many Inspections Guarantee 95% Detection?

Under exact binomial sampling n = ⌈ln(1 − C) / ln(1 − p)⌉, catching a 5% non-compliance rate with 95% confidence requires exactly 59 random inspections (independent of whether there are 500 or 50,000 factories!) — while catching a rare 1% violator explodes to 299 inspections!

- Study ID: Tier 3 #1408 (stigler-regulatory-audit-sampling-detection)
- Bundled hub: sanh2o/open-calc-law-governance
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes perfectly accurate inspections; false negatives during fieldwork require dividing p by test sensitivity.
- Simple random sampling ignores strategic concealment by repeat violators who game predictable schedules.
