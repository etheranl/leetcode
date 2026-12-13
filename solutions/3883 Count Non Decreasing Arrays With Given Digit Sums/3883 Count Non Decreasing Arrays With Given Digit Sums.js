/**
 * @desc see:https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/description/
 */

const DIGIT_SUM_LOOKUP = (() => {
  const res = Array.from({ length: 51 }, () => []);
  for (let i = 0; i <= 5000; i++) {
    let x = i, s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    res[s].push(i);
  }
  return res;
})();

/**
 * @param {number[]} digitSum
 * @return {number}
 */
var countArrays = function(digitSum) {
  const MOD = 1000000007;
  let dp = [[0, 1]];
  for (let idx = 0; idx < digitSum.length; idx++) {
    const vals = DIGIT_SUM_LOOKUP[digitSum[idx]];
    if (!vals || vals.length === 0) return 0;
    const next = [];
    let prefix = 0, i = 0;
    for (let j = 0; j < vals.length; j++) {
      const v = vals[j];
      while (i < dp.length && dp[i][0] <= v) {
        prefix += dp[i][1];
        if (prefix >= MOD) prefix -= MOD;
        i++;
      }
      if (prefix > 0) {
        next.push([v, prefix]);
      }
    }
    if (next.length === 0) return 0;
    dp = next;
  }
  let ans = 0;
  for (let i = 0; i < dp.length; i++) {
    ans += dp[i][1];
    if (ans >= MOD) ans -= MOD;
  }
  return ans;
};
