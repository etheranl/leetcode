/**
 * @desc see:https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number[][]} indices
 * @return {number}
 */
var oddCells = function(n, m, indices) {
  const matrix = new Array(n).fill().map(_ => new Array(m).fill(0));

  indices.forEach(indice => {
    const [row, column] = indice;
    matrix[row].forEach((value, index) => matrix[row][index] = value + 1);
    matrix.forEach(row => row[column] = row[column] + 1);
  });

  return matrix.reduce((count, row) => {
    return count + row.filter(value => value % 2 !== 0).length;
  }, 0);
};
