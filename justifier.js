// Contextual justifications for allocation
function generateJustification(agent, stats) {
  let reasons = [];
  if (agent.performanceScore === stats.performanceScore.max)
    reasons.push('Outstanding performance');
  else if (agent.performanceScore > stats.performanceScore.min)
    reasons.push('Good performance');
  if (agent.seniorityMonths > (stats.seniorityMonths.max / 2))
    reasons.push('Valued loyalty');
  if (agent.targetAchievedPercent === stats.targetAchievedPercent.max)
    reasons.push('Achieved top sales targets');
  else if (agent.targetAchievedPercent > stats.targetAchievedPercent.min)
    reasons.push('Consistently meets targets');
  if (agent.activeClients === stats.activeClients.max)
    reasons.push('High client load');
  if (reasons.length === 0) reasons.push('Equal contribution');
  return reasons.join(', ');
}

module.exports = { generateJustification };
