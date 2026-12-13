/**
 * @desc see:https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @param {string} target
 * @return {number}
 */
var interleaveCharacters = function(word1, word2, target) {
  const MOD = 1000000007;
  const n = word1.length, m = word2.length;
  const stride = m + 1;
  const size = (n + 1) * stride;
  let dp = new Int32Array(size);
  let nextDp = new Int32Array(size);
  const col = new Int32Array(stride);
  dp[0] = 1;

  for (let ti = 0; ti < target.length; ti++) {
    const c = target[ti];
    nextDp.fill(0);
    col.fill(0);
    for (let i = 0; i <= n; i++) {
      const rowOff = i * stride;
      const nextRowOff = rowOff + stride;
      const match1 = i < n && word1[i] === c;
      let row = 0;
      for (let j = 0; j <= m; j++) {
        const cur = dp[rowOff + j];
        row += cur;
        if (row >= MOD) row -= MOD;
        if (j < m && word2[j] === c) {
          let v = nextDp[rowOff + j + 1] + row;
          if (v >= MOD) v -= MOD;
          nextDp[rowOff + j + 1] = v;
        }
        let cv = col[j] + cur;
        if (cv >= MOD) cv -= MOD;
        col[j] = cv;
        if (match1) {
          let v = nextDp[nextRowOff + j] + cv;
          if (v >= MOD) v -= MOD;
          nextDp[nextRowOff + j] = v;
        }
      }
    }
    const tmp = dp;
    dp = nextDp;
    nextDp = tmp;
  }

  let result = 0;
  for (let i = 1; i <= n; i++) {
    const off = i * stride;
    for (let j = 1; j <= m; j++) {
      result += dp[off + j];
      if (result >= MOD) result -= MOD;
    }
  }
  return result;
};
