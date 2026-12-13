/**
 * @desc see:https://leetcode.com/problems/range-sum-query-2d-immutable/description/
 */

/**
 * @param {number[][]} matrix
 */
var NumMatrix = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  this.sums = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) this.sums[i + 1][j + 1] = matrix[i][j] + this.sums[i][j + 1] + this.sums[i + 1][j] - this.sums[i][j];
  }
};

/** 
 * @param {number} row1 
 * @param {number} col1 
 * @param {number} row2 
 * @param {number} col2
 * @return {number}
 */
NumMatrix.prototype.sumRegion = function (row1, col1, row2, col2) {
  const s = this.sums;
  return s[row2 + 1][col2 + 1] - s[row1][col2 + 1] - s[row2 + 1][col1] + s[row1][col1];
};
