/**
 * @desc see:https://leetcode.com/problems/longest-well-performing-interval/description/
 */

/**
 * @param {number[]} hours
 * @return {number}
 */
var longestWPI = function(hours) {
  let result = 0;
  let score = 0;
  const seen = new Map();

  for (let i = 0; i < hours.length; i++) {
    score += hours[i] > 8 ? 1 : -1;

    if (score > 0) {
      result = i + 1;
    } else {
      if (!seen.has(score)) {
        seen.set(score, i);
      }
      if (seen.has(score - 1)) {
        result = Math.max(result, i - seen.get(score - 1));
      }
    }
  }

  return result;
};
