/**
 * @desc see:https://leetcode.com/problems/combination-sum-iii/description/
 */

/**
 * @param {number} k
 * @param {number} n
 * @return {number[][]}
 */
var combinationSum3 = function (k, n) {
  const result = [], path = [];
  const dfs = (start, remain) => {
    if (path.length === k) {
      if (remain === 0) result.push(path.slice());
      return;
    }
    for (let i = start; i <= 9 && i <= remain; i++) {
      path.push(i);
      dfs(i + 1, remain - i);
      path.pop();
    }
  };
  dfs(1, n);
  return result;
};
