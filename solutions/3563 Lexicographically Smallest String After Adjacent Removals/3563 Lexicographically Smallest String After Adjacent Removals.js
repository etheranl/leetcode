/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var lexicographicallySmallestString = function(s) {
  const n = s.length;
  const codes = new Int32Array(n);
  for (let i = 0; i < n; i++) codes[i] = s.charCodeAt(i);

  const canEmpty = Array.from({ length: n }, () => new Uint8Array(n));
  for (let len = 2; len <= n; len += 2) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1;
      const diff = Math.abs(codes[i] - codes[j]);
      if ((diff === 1 || diff === 25) && (j === i + 1 || canEmpty[i + 1][j - 1])) {
        canEmpty[i][j] = 1;
        continue;
      }
      for (let k = i + 1; k < j; k += 2) {
        if (canEmpty[i][k] && canEmpty[k + 1][j]) {
          canEmpty[i][j] = 1;
          break;
        }
      }
    }
  }

  const dp = new Array(n + 1).fill('');
  for (let i = n - 1; i >= 0; i--) {
    let best = s[i] + dp[i + 1];
    for (let j = i + 1; j < n; j += 2) {
      if (canEmpty[i][j] && dp[j + 1] < best) {
        best = dp[j + 1];
      }
    }
    dp[i] = best;
  }
  return dp[0];
};
