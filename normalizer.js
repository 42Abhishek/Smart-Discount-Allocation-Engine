function getStats(agents, keys) {
  const stats = {};
  keys.forEach(k => {
    stats[k] = { min: Math.min(...agents.map(a => a[k])), max: Math.max(...agents.map(a => a[k])) };
  });
  return stats;
}

function normalize(agent, stats, keys) {
  const norm = {};
  keys.forEach(k => {
    if (stats[k].max === stats[k].min) norm[k] = 1;
    else norm[k] = (agent[k] - stats[k].min) / (stats[k].max - stats[k].min);
  });
  return norm;
}

module.exports = { getStats, normalize };
