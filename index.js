#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { WEIGHTS } = require('./config');
const { allocateDiscounts, getMinMax } = require('./engine');

// usage: node index.js sampleInput.json
const inputFile = process.argv[2];
fs.readFile(path.resolve(inputFile), 'utf-8', (err, data) => {
  if (err) { console.error(err); process.exit(1); }
  const input = JSON.parse(data);

  const { minPerAgent, maxPerAgent } = getMinMax(input.siteKitty, input.salesAgents.length);

  const result = allocateDiscounts(input, WEIGHTS, minPerAgent, maxPerAgent);
  console.log(JSON.stringify(result, null, 2));
});

