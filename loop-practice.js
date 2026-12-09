"use strict";
// Run with: node loop-practice.js  (or load in a page and open the console)
function sumPrices(items) {
  if (!Array.isArray(items) || items.length === 0) {
    // Guard: do...while always runs once, so items[0] would be undefined for an empty array.
    console.log("Guard: empty array, nothing to process.");
    return 0;
  }
  let i = 0, total = 0;
  do { total += items[i].price; i++; } while (i < items.length);
  return total;
}
console.log("Sample total:", sumPrices([{ price: 6500 }, { price: 28000 }, { price: 15000 }])); // 49500
console.log("Empty total:", sumPrices([]));  // 0
