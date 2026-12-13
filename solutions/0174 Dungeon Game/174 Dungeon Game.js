/**
 * @desc see:https://leetcode.com/problems/dungeon-game/description/
 */

/**
 * @param {number[][]} dungeon
 * @return {number}
 */
var calculateMinimumHP = function (dungeon) {
  const m = dungeon.length, n = dungeon[0].length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[n - 1] = 1;
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) dp[j] = Math.max(1, Math.min(dp[j], dp[j + 1]) - dungeon[i][j]);
  }
  return dp[0];
};
