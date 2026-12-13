/**
 * @desc see:https://leetcode.com/problems/game-of-life/description/
 */

/**
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function (board) {
  const m = board.length, n = board[0].length;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      let live = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if ((dr || dc) && board[r + dr] && (board[r + dr][c + dc] & 1)) live++;
        }
      }
      if (live === 3 || (live === 2 && (board[r][c] & 1))) board[r][c] |= 2;
    }
  }
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) board[r][c] >>= 1;
};
