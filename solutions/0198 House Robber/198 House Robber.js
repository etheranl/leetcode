/**
 * @desc see:https://leetcode.com/problems/house-robber/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  let prev = 0, cur = 0;
  for (const num of nums) [prev, cur] = [cur, Math.max(cur, prev + num)];
  return cur;
};
