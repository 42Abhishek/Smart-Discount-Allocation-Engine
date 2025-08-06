const { allocateDiscounts, getMinMax } = require('../engine');
const { WEIGHTS } = require('../config');

function testNormal() {
  const input = {
    siteKitty: 10000,
    salesAgents: [
      {id: "X", performanceScore: 90, seniorityMonths: 12, targetAchievedPercent: 90, activeClients: 10},
      {id: "Y", performanceScore: 70, seniorityMonths: 6, targetAchievedPercent: 70, activeClients: 5}
    ]
  };
  const {minPerAgent, maxPerAgent} = getMinMax(input.siteKitty, input.salesAgents.length);
  const output = allocateDiscounts(input, WEIGHTS, minPerAgent, maxPerAgent);
  const sum = output.allocations.reduce((a, x) => a + x.assignedDiscount, 0);
  if (sum !== 10000) throw "Total allocation mismatch";
}

function testAllSame() {
  const input = {
    siteKitty: 1500,
    salesAgents: [
      {id: "A", performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 75, activeClients: 5},
      {id: "B", performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 75, activeClients: 5},
      {id: "C", performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 75, activeClients: 5}
    ]
  };
  const {minPerAgent, maxPerAgent} = getMinMax(input.siteKitty, input.salesAgents.length);
  const output = allocateDiscounts(input, WEIGHTS, minPerAgent, maxPerAgent);
  output.allocations.forEach(a => {
    if (a.assignedDiscount < minPerAgent || a.assignedDiscount > maxPerAgent) throw "Outside min/max for all-same";
  });
}

function testRounding() {
  const input = {
    siteKitty: 99,
    salesAgents: [
      {id: "A", performanceScore: 99, seniorityMonths: 1, targetAchievedPercent: 1, activeClients: 1},
      {id: "B", performanceScore: 1,  seniorityMonths: 1, targetAchievedPercent: 1, activeClients: 1}
    ]
  };
  const {minPerAgent, maxPerAgent} = getMinMax(input.siteKitty, input.salesAgents.length);
  const out = allocateDiscounts(input, WEIGHTS, minPerAgent, maxPerAgent);
  const sum = out.allocations.reduce((s,x)=>s+x.assignedDiscount,0);
  if (sum !== 99) throw "Rounding failed";
}

testNormal(); testAllSame(); testRounding();
console.log("All tests passed.");
