/**
 * @desc see:https://leetcode.com/problems/frog-jump-ii/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
var maxJump = function(stones) {
  let result = stones[1];
  for (let i = 2; i < stones.length; i++) {
    result = Math.max(result, stones[i] - stones[i - 2]);
  }
  return result;
};
