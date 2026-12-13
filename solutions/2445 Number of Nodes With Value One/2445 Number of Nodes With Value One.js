/**
 * @desc see:https://leetcode.com/problems/number-of-nodes-with-value-one/description/
 */

/**
 * @param {number} n
 * @param {number[]} queries
 * @return {number}
 */
var numberOfNodes = function(n, queries) {
  const flipCount = new Array(n + 1).fill(0);

  for (const query of queries) {
    flipCount[query]++;
  }

  let result = 0;
  for (let i = 1; i <= n; i++) {
    let totalFlips = 0;
    let current = i;

    while (current >= 1) {
      totalFlips += flipCount[current];
      current = Math.floor(current / 2);
    }

    if (totalFlips % 2 === 1) {
      result++;
    }
  }

  return result;
};
