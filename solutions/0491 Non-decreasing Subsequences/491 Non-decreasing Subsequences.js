/**
 * @desc see:https://leetcode.com/problems/non-decreasing-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var findSubsequences = function (nums) {
  const result = [], path = [];
  const dfs = (start) => {
    if (path.length >= 2) result.push(path.slice());
    const used = new Set();
    for (let i = start; i < nums.length; i++) {
      if (used.has(nums[i]) || (path.length && nums[i] < path[path.length - 1])) continue;
      used.add(nums[i]);
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return result;
};
