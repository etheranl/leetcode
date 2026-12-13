/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-set-cooking-time/description/
 */

/**
 * @param {number} startAt
 * @param {number} moveCost
 * @param {number} pushCost
 * @param {number} targetSeconds
 * @return {number}
 */
var minCostSetTime = function(startAt, moveCost, pushCost, targetSeconds) {
  const minutes1 = Math.floor(targetSeconds / 60);
  const seconds1 = targetSeconds % 60;
  let result = Infinity;

  if (minutes1 <= 99) {
    const digits1 = getDigits(minutes1, seconds1);
    result = Math.min(result, calculateCost(digits1));
  }

  const minutes2 = Math.floor(targetSeconds / 60) - 1;
  const seconds2 = targetSeconds % 60 + 60;
  if (minutes2 >= 0 && minutes2 <= 99 && seconds2 <= 99) {
    const digits2 = getDigits(minutes2, seconds2);
    result = Math.min(result, calculateCost(digits2));
  }

  return result;

  function calculateCost(digits) {
    let totalCost = 0;
    let currentDigit = startAt;

    for (const digit of digits) {
      if (digit !== currentDigit) {
        totalCost += moveCost;
        currentDigit = digit;
      }
      totalCost += pushCost;
    }

    return totalCost;
  }

  function getDigits(minutes, seconds) {
    const result = [];

    if (minutes > 0) {
      if (minutes >= 10) {
        result.push(Math.floor(minutes / 10));
      }
      result.push(minutes % 10);
    }

    if (minutes > 0 || seconds >= 10) {
      result.push(Math.floor(seconds / 10));
    }

    result.push(seconds % 10);

    return result;
  }
};
