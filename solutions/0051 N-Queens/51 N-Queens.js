/**
 * @desc see:https://leetcode.com/problems/n-queens/description/
 */

/**
 * @param {number} n
 * @return {string[][]}
 */
var solveNQueens = function (n) {
  const result = [], queens = [];
  const cols = new Set(), diag1 = new Set(), diag2 = new Set();
  const place = (row) => {
    if (row === n) {
      result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag1.has(row - c) || diag2.has(row + c)) continue;
      cols.add(c);
      diag1.add(row - c);
      diag2.add(row + c);
      queens.push(c);
      place(row + 1);
      cols.delete(c);
      diag1.delete(row - c);
      diag2.delete(row + c);
      queens.pop();
    }
  };
  place(0);
  return result;
};
