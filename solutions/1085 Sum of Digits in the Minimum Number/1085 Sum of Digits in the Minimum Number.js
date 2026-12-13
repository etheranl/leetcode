/**
 * @desc see:https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfDigits = function(nums) {
  const digitSum = Math.min(...nums)
    .toString()
    .split('')
    .reduce((sum, digit) => sum + parseInt(digit), 0);

  return digitSum % 2 === 0 ? 1 : 0;
};
