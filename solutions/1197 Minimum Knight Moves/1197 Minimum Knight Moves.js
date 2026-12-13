/**
 * @desc see:https://leetcode.com/problems/minimum-knight-moves/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var minKnightMoves = function(x, y) {
  x = Math.abs(x);
  y = Math.abs(y);

  const memo = new Map();
  return dfs(x, y);

  function dfs(currX, currY) {
    if (currX + currY === 0) return 0;
    if (currX + currY === 2) return 2;

    const key = `${currX},${currY}`;
    if (memo.has(key)) return memo.get(key);

    const result = Math.min(
      dfs(Math.abs(currX - 1), Math.abs(currY - 2)),
      dfs(Math.abs(currX - 2), Math.abs(currY - 1))
    ) + 1;

    memo.set(key, result);
    return result;
  }
};
