/**
 * @desc see:https://leetcode.com/problems/student-attendance-record-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var checkRecord = function (n) {
  const MOD = 1000000007;
  let dp = [1, 0, 0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    const next = new Array(6).fill(0);
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const cur = dp[a * 3 + l];
        if (!cur) continue;
        next[a * 3] = (next[a * 3] + cur) % MOD;
        if (l < 2) next[a * 3 + l + 1] = (next[a * 3 + l + 1] + cur) % MOD;
        if (a === 0) next[3] = (next[3] + cur) % MOD;
      }
    }
    dp = next;
  }
  return dp.reduce((a, b) => (a + b) % MOD, 0);
};
