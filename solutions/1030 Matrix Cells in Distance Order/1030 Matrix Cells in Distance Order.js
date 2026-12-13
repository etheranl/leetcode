/**
 * @desc see:https://leetcode.com/problems/matrix-cells-in-distance-order/description/
 */

/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rCenter
 * @param {number} cCenter
 * @return {number[][]}
 */
var allCellsDistOrder = function(rows, cols, rCenter, cCenter) {
  const result = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      result.push([row, col]);
    }
  }
  return result.sort((a, b) => {
    return Math.abs(a[0] - rCenter) + Math.abs(a[1] - cCenter)
      - Math.abs(b[0] - rCenter) - Math.abs(b[1] - cCenter);
  });
};
