/**
 * @desc see:https://leetcode.com/problems/single-number-iii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function (nums) {
  let xor = 0;
  for (const num of nums) xor ^= num;
  const bit = xor & -xor;
  let a = 0;
  for (const num of nums) if (num & bit) a ^= num;
  return [a, xor ^ a];
};
