/**
 * @desc see:https://leetcode.com/problems/combination-sum/description/
 */

/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function (candidates, target) {
  const result = [], path = [];
  candidates.sort((a, b) => a - b);
  const dfs = (start, remain) => {
    if (remain === 0) {
      result.push(path.slice());
      return;
    }
    for (let i = start; i < candidates.length && candidates[i] <= remain; i++) {
      path.push(candidates[i]);
      dfs(i, remain - candidates[i]);
      path.pop();
    }
  };
  dfs(0, target);
  return result;
};
