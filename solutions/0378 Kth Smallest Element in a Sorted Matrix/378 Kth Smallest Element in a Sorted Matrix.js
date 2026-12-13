/**
 * @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function (matrix, k) {
  const n = matrix.length;
  let lo = matrix[0][0], hi = matrix[n - 1][n - 1];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let count = 0, col = n - 1;
    for (let row = 0; row < n; row++) {
      while (col >= 0 && matrix[row][col] > mid) col--;
      count += col + 1;
    }
    if (count >= k) hi = mid; else lo = mid + 1;
  }
  return lo;
};
