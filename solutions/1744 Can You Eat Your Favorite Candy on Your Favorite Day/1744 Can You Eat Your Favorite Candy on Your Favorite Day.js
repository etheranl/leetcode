/**
 * @desc see:https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/
 */

/**
 * @param {number[]} candiesCount
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canEat = function(candiesCount, queries) {
  const prefixSums = [0];
  for (const count of candiesCount) {
    prefixSums.push(prefixSums.at(-1) + count);
  }

  const result = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const [type, day, cap] = queries[i];
    const minCandies = day;
    const maxCandies = (day + 1) * cap;
    const typeStart = prefixSums[type];
    const typeEnd = prefixSums[type + 1] - 1;
    result[i] = maxCandies > typeStart && minCandies <= typeEnd;
  }

  return result;
};
