/**
 * @desc see:https://leetcode.com/problems/largest-number/description/
 */

/**
 * @param {number[]} nums
 * @return {string}
 */
var largestNumber = function (nums) {
  const strs = nums.map(String).sort((a, b) => (b + a > a + b ? 1 : b + a < a + b ? -1 : 0));
  return strs[0] === '0' ? '0' : strs.join('');
};
