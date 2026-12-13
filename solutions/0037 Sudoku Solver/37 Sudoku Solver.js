/**
 * @desc see:https://leetcode.com/problems/sudoku-solver/description/
 */

/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solveSudoku = function (board) {
  const rows = new Array(9).fill(0), cols = new Array(9).fill(0), boxes = new Array(9).fill(0);
  const empty = [];
  const boxOf = (r, c) => Math.floor(r / 3) * 3 + Math.floor(c / 3);
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === '.') {
        empty.push([r, c]);
        continue;
      }
      const bit = 1 << (board[r][c] - 1);
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[boxOf(r, c)] |= bit;
    }
  }
  const solve = (idx) => {
    if (idx === empty.length) return true;
    let pick = idx, fewest = 10;
    for (let i = idx; i < empty.length; i++) {
      const [r, c] = empty[i];
      const used = rows[r] | cols[c] | boxes[boxOf(r, c)];
      let free = 0;
      for (let d = 0; d < 9; d++) if (!(used & (1 << d))) free++;
      if (free < fewest) {
        fewest = free;
        pick = i;
      }
    }
    [empty[idx], empty[pick]] = [empty[pick], empty[idx]];
    const [r, c] = empty[idx], b = boxOf(r, c);
    for (let d = 0; d < 9; d++) {
      const bit = 1 << d;
      if ((rows[r] | cols[c] | boxes[b]) & bit) continue;
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
      board[r][c] = String(d + 1);
      if (solve(idx + 1)) return true;
      rows[r] ^= bit;
      cols[c] ^= bit;
      boxes[b] ^= bit;
    }
    board[r][c] = '.';
    [empty[idx], empty[pick]] = [empty[pick], empty[idx]];
    return false;
  };
  solve(0);
};
