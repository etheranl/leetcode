/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-winning-sequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countWinningSequences = function(s) {
  const MOD = 1000000007;
  const n = s.length;
  const offset = n;
  const width = 2 * n + 1;

  const mapCode = (ch) => (ch === 'F' ? 0 : ch === 'W' ? 1 : 2);
  const score = (a, b) => {
    const d = (b - a + 3) % 3;
    return d === 1 ? 1 : d === 2 ? -1 : 0;
  };

  let dp = [new Int32Array(width), new Int32Array(width), new Int32Array(width)];
  let ndp = [new Int32Array(width), new Int32Array(width), new Int32Array(width)];

  const a0 = mapCode(s[0]);
  for (let b = 0; b < 3; b++) {
    dp[b][offset + score(a0, b)] = 1;
  }

  for (let i = 1; i < n; i++) {
    const a = mapCode(s[i]);
    const lo = offset - i;
    const hi = offset + i;
    for (let b = 0; b < 3; b++) {
      ndp[b].fill(0, lo - 1, hi + 2);
      const delta = score(a, b);
      const p1 = (b + 1) % 3;
      const p2 = (b + 2) % 3;
      const dp1 = dp[p1];
      const dp2 = dp[p2];
      const target = ndp[b];
      for (let j = lo; j <= hi; j++) {
        let sum = dp1[j] + dp2[j];
        if (sum >= MOD) sum -= MOD;
        target[j + delta] = sum;
      }
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }

  let ans = 0;
  for (let j = offset + 1; j <= offset + n; j++) {
    ans += dp[0][j];
    if (ans >= MOD) ans -= MOD;
    ans += dp[1][j];
    if (ans >= MOD) ans -= MOD;
    ans += dp[2][j];
    if (ans >= MOD) ans -= MOD;
  }
  return ans;
};
