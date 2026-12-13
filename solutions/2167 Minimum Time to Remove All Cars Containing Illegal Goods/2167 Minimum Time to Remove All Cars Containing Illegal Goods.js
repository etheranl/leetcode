/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minimumTime = function(s) {
  let leftCost = 0;
  let result = s.length;

  for (let i = 0; i < s.length; i++) {
    leftCost = Math.min(leftCost + (s[i] === '1' ? 2 : 0), i + 1);
    const rightCost = s.length - i - 1;
    result = Math.min(result, leftCost + rightCost);
  }

  return result;
};
