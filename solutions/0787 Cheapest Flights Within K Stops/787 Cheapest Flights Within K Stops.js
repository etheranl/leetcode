/**
 * @desc see:https://leetcode.com/problems/cheapest-flights-within-k-stops/description/
 */

/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
var findCheapestPrice = function(n, flights, src, dst, k) {
  const MAX_INT = Number.MAX_SAFE_INTEGER;
  let prices = new Array(n).fill(MAX_INT);
  prices[src] = 0;

  for (let i = 0; i <= k; i++) {
    const tempPrices = [...prices];

    for (const [from, to, price] of flights) {
      if (prices[from] === MAX_INT) continue;

      const newPrice = prices[from] + price;
      if (newPrice < tempPrices[to]) {
        tempPrices[to] = newPrice;
      }
    }

    prices = tempPrices;
  }

  return prices[dst] === MAX_INT ? -1 : prices[dst];
};
