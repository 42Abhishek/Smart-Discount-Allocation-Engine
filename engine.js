const { getStats, normalize } = require('./normalizer');
const { generateJustification } = require('./justifier');

function getMinMax(kitty, n) {
  const equalShare = kitty / n;
  const minShare = Math.floor(0.1 * equalShare);         // 10% of equal share (floor)
  const maxShare = Math.floor(Math.min(0.4 * kitty, 2 * equalShare));  // min(40% of kitty, 2x equal)
  return {minPerAgent: minShare, maxPerAgent: maxShare};
}

function allocateDiscounts(input, weights, minPerAgent, maxPerAgent) {
  const keys = Object.keys(weights);
  const agents = input.salesAgents.map(a => ({ ...a })); // clone
  const kitty = input.siteKitty;
  const stats = getStats(agents, keys);

  // 1. Compute normalized weighted score
  agents.forEach(a => {
    a.norm = normalize(a, stats, keys);
    a.score = keys.reduce((acc, k) => acc + a.norm[k] * weights[k], 0);
  });

  const totalScore = agents.reduce((s, a) => s + a.score, 0);

  // 2. Proportional allocation, respecting min/max
  let totalAllocated = 0;
  const allocations = agents.map((agent, i) => {
    let ideal = totalScore === 0 ? kitty / agents.length : (agent.score / totalScore) * kitty;
    let clamped = Math.max(minPerAgent, Math.min(ideal, maxPerAgent));

    // Last agent: assign whatever is left
    if (i === agents.length - 1) clamped = kitty - totalAllocated;
    else clamped = Math.round(clamped);

    totalAllocated += clamped;
    return {
      id: agent.id,
      assignedDiscount: clamped,
      justification: generateJustification(agent, stats)
    }
  });

  return { allocations };
}

module.exports = { allocateDiscounts, getMinMax };

