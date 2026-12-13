/**
 * @desc see:https://leetcode.com/problems/spiral-matrix-ii/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
var generateMatrix = function (n) {
  const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
  let top = 0, bottom = n - 1, left = 0, right = n - 1, value = 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) matrix[top][c] = value++;
    top++;
    for (let r = top; r <= bottom; r++) matrix[r][right] = value++;
    right--;
    for (let c = right; c >= left && top <= bottom; c--) matrix[bottom][c] = value++;
    bottom--;
    for (let r = bottom; r >= top && left <= right; r--) matrix[r][left] = value++;
    left++;
  }
  return matrix;
};
