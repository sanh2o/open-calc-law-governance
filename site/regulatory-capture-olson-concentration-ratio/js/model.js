export function compute({ transferM, dwlPct, producers, consumersM }) {
  const T = Math.max(1, Number(transferM)) * 1e6;
  const dwl = T * Math.max(0, Number(dwlPct) / 100);
  const Np = Math.max(1, Number(producers));
  const Nc = Math.max(10, Number(consumersM) * 1e6);
  const producerStakeUsd = T / Np;
  const consumerLossUsd = (T + dwl) / Nc;
  const asymmetryX = producerStakeUsd / consumerLossUsd;
  const mobThresh = 50; // $50 time/attention cost to write, organize, or donate
  const consumerMobilizes = consumerLossUsd >= mobThresh ? 1 : 0;
  return { producerStakeUsd, consumerLossUsd, asymmetryX, consumerMobilizes };
}
