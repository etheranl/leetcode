/**
 * @desc see:https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getSmallestString = function(n, k) {
  const result = new Array(n).fill('a');
  let remainingValue = k - n;

  for (let i = n - 1; i >= 0 && remainingValue > 0; i--) {
    const addValue = Math.min(25, remainingValue);
    result[i] = String.fromCharCode(97 + addValue);
    remainingValue -= addValue;
  }

  return result.join('');
};
