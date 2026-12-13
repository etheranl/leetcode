/**
 * @desc see:https://leetcode.com/problems/valid-sudoku/description/
 */

/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function (board) {
  const seen = new Set();
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (v === '.') continue;
      for (const key of [`r${r}${v}`, `c${c}${v}`, `b${Math.floor(r / 3)}${Math.floor(c / 3)}${v}`]) {
        if (seen.has(key)) return false;
        seen.add(key);
      }
    }
  }
  return true;
};
