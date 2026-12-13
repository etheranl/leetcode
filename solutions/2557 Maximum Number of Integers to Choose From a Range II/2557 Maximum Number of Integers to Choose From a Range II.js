/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/description/
 */

/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @return {number}
 */
var maxCount = function(banned, n, maxSum) {
  const initialLimit = Math.min(n, Math.floor((-1 + Math.sqrt(1 + 8 * maxSum)) / 2));
  const bannedNumbers = new Set(banned);
  let totalSum = Math.floor(initialLimit * (initialLimit + 1) / 2);
  let result = initialLimit;

  for (const bannedNumber of bannedNumbers) {
    if (bannedNumber <= initialLimit) {
      totalSum -= bannedNumber;
      result -= 1;
    }
  }

  for (let candidate = initialLimit + 1; candidate <= n; candidate++) {
    if (totalSum + candidate > maxSum) {
      return result;
    }

    if (!bannedNumbers.has(candidate)) {
      totalSum += candidate;
      result += 1;
    }
  }

  return result;
};
