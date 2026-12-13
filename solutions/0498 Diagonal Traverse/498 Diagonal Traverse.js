/**
 * @desc see:https://leetcode.com/problems/diagonal-traverse/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findDiagonalOrder = function (mat) {
  const m = mat.length, n = mat[0].length, result = [];
  for (let d = 0; d < m + n - 1; d++) {
    const diagonal = [];
    for (let r = Math.max(0, d - n + 1); r <= Math.min(d, m - 1); r++) diagonal.push(mat[r][d - r]);
    if (d % 2 === 0) diagonal.reverse();
    result.push(...diagonal);
  }
  return result;
};
