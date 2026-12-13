/**
 * @desc see:https://leetcode.com/problems/chalkboard-xor-game/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var xorGame = function(nums) {
  const total = nums.reduce((xor, num) => xor ^ num, 0);
  if (total === 0) return true;
  return nums.length % 2 === 0;
};
