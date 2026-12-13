/**
 * @desc see:https://leetcode.com/problems/combinations/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function (n, k) {
  const result = [], path = [];
  const dfs = (start) => {
    if (path.length === k) {
      result.push(path.slice());
      return;
    }
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(1);
  return result;
};
