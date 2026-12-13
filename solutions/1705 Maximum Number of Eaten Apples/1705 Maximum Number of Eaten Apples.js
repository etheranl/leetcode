/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-eaten-apples/description/
 */

/**
 * @param {number[]} apples
 * @param {number[]} days
 * @return {number}
 */
var eatenApples = function(apples, days) {
  const expiryCounts = new Array(40001).fill(0);
  let result = 0;
  let earliestExpiry = Infinity;
  let maxExpiry = apples.length;

  for (let day = 0; day <= maxExpiry; day++) {
    if (earliestExpiry < day) earliestExpiry = day;

    if (day < apples.length && apples[day]) {
      const expiry = day + days[day] - 1;
      expiryCounts[expiry] += apples[day];
      earliestExpiry = Math.min(expiry, earliestExpiry);
      maxExpiry = Math.max(expiry, maxExpiry);
    }

    while (!expiryCounts[earliestExpiry] && earliestExpiry < maxExpiry) {
      earliestExpiry++;
    }

    if (expiryCounts[earliestExpiry]) {
      result++;
      expiryCounts[earliestExpiry]--;
    }
  }

  return result;
};
