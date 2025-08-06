# Smart Discount Allocation Engine

## Approach

- Normalize each agent’s attributes to a 0-1 scale for fairness.
- Weighted scoring using configurable weights in `config.js`.
- Dynamic justification for each allocation.
- Reasonable min/max enforced (see logic in index.js).
- Modular: Change weights/logic in one place, plug modules in/out.
- Handles all-same, rounding, and normal allocation cases.

## How to Run

1. Place your input in `sampleInput.json`.
2. Run: `node index.js sampleInput.json`
3. Output is in JSON with justifications.

## Test

Run: `node test/engine.test.js`
