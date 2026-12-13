/**
 * @desc see:https://leetcode.com/problems/house-robber-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  if (nums.length === 1) return nums[0];
  const robRange = (lo, hi) => {
    let prev = 0, cur = 0;
    for (let i = lo; i <= hi; i++) [prev, cur] = [cur, Math.max(cur, prev + nums[i])];
    return cur;
  };
  return Math.max(robRange(0, nums.length - 2), robRange(1, nums.length - 1));
};
