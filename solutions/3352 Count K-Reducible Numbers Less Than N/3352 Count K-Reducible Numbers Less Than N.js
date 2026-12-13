/**
 * @desc see:https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKReducibleNumbers = function(s, k) {
  const MOD = 1000000007;
  const n = s.length;
  const cnt = new Int32Array(n);
  for (let i = 2; i < n; i++) {
    let x = i;
    let bits = 0;
    while (x > 0) {
      x &= x - 1;
      bits++;
    }
    cnt[i] = cnt[bits] + 1;
  }

  const dp = new Int32Array(n);
  let curr = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i - 1; j >= 0; j--) {
      let val = dp[j + 1] + dp[j];
      if (val >= MOD) val -= MOD;
      dp[j + 1] = val;
    }
    if (s.charCodeAt(i) === 49) {
      dp[curr]++;
      if (dp[curr] >= MOD) dp[curr] -= MOD;
      curr++;
    }
  }

  let res = 0;
  for (let i = 1; i < n; i++) {
    if (cnt[i] < k) {
      res += dp[i];
      if (res >= MOD) res -= MOD;
    }
  }
  return res;
};
