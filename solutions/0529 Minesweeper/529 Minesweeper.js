/**
 * @desc see:https://leetcode.com/problems/minesweeper/description/
 */

/**
 * @param {character[][]} board
 * @param {number[]} click
 * @return {character[][]}
 */
var updateBoard = function (board, click) {
  const m = board.length, n = board[0].length, [cr, cc] = click;
  if (board[cr][cc] === 'M') {
    board[cr][cc] = 'X';
    return board;
  }
  const stack = [[cr, cc]];
  board[cr][cc] = 'B';
  while (stack.length) {
    const [r, c] = stack.pop(), neighbors = [];
    let mines = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if ((!dr && !dc) || nr < 0 || nc < 0 || nr >= m || nc >= n) continue;
        if (board[nr][nc] === 'M') mines++;
        else if (board[nr][nc] === 'E') neighbors.push([nr, nc]);
      }
    }
    if (mines) {
      board[r][c] = String(mines);
      continue;
    }
    for (const [nr, nc] of neighbors) {
      board[nr][nc] = 'B';
      stack.push([nr, nc]);
    }
  }
  return board;
};
