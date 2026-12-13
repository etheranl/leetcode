/**
 * @desc see:https://leetcode.com/problems/perfect-number/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
var checkPerfectNumber = function (num) {
  if (num === 1) return false;
  let sum = 1;
  for (let d = 2; d * d <= num; d++) {
    if (num % d !== 0) continue;
    sum += d;
    if (d * d !== num) sum += num / d;
  }
  return sum === num;
};
