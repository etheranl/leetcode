/**
 * @desc see:https://leetcode.com/problems/count-number-of-texts/description/
 */

/**
 * @param {string} pressedKeys
 * @return {number}
 */
var countTexts = function(pressedKeys) {
  const mod = 1e9 + 7;
  const maxGroup = pressedKeys.length;
  const dp = new Array(maxGroup + 1).fill(0);
  dp[0] = 1;

  const map = new Map([
    ['2', 3], ['3', 3], ['4', 3], ['5', 3],
    ['6', 3], ['7', 4], ['8', 3], ['9', 4]
  ]);

  for (let i = 1; i <= maxGroup; i++) {
    dp[i] = dp[i - 1];
    if (i >= 2 && pressedKeys[i - 1] === pressedKeys[i - 2]) {
      dp[i] = (dp[i] + dp[i - 2]) % mod;
    }
    if (i >= 3 && pressedKeys[i - 1] === pressedKeys[i - 2]
        && pressedKeys[i - 2] === pressedKeys[i - 3]) {
      dp[i] = (dp[i] + dp[i - 3]) % mod;
    }
    if (i >= 4 && pressedKeys[i - 1] === pressedKeys[i - 2]
        && pressedKeys[i - 2] === pressedKeys[i - 3]
        && pressedKeys[i - 3] === pressedKeys[i - 4] && map.get(pressedKeys[i - 1]) === 4) {
      dp[i] = (dp[i] + dp[i - 4]) % mod;
    }
  }

  return dp[maxGroup];
};
