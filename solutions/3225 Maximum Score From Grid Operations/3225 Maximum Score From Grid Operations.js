/**
 * @desc see:https://leetcode.com/problems/maximum-score-from-grid-operations/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumScore = function(grid) {
  const n = grid.length;
  const s = Array.from({ length: n }, () => new Float64Array(n + 1));
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      s[j][i + 1] = s[j][i] + grid[i][j];
    }
  }

  const NEG_INF = -Infinity;
  let f = Array.from({ length: n + 1 }, () => new Float64Array(n + 1).fill(NEG_INF));
  for (let h = 0; h <= n; h++) {
    f[h][0] = 0;
  }

  const pre = new Float64Array(n + 2);
  const suf = new Float64Array(n + 2);

  for (let j = 0; j < n - 1; j++) {
    const g = Array.from({ length: n + 1 }, () => new Float64Array(n + 1).fill(NEG_INF));
    const colSum = s[j];
    for (let h1 = 0; h1 <= n; h1++) {
      const fh1 = f[h1];
      pre[0] = fh1[0];
      for (let h2 = 1; h2 <= n; h2++) {
        pre[h2] = pre[h2 - 1] > fh1[h2] ? pre[h2 - 1] : fh1[h2];
      }
      suf[n + 1] = NEG_INF;
      for (let h2 = n; h2 >= 0; h2--) {
        let v = NEG_INF;
        if (fh1[h2] !== NEG_INF) {
          const diff = colSum[h2] - colSum[h1];
          v = fh1[h2] + (diff > 0 ? diff : 0);
        }
        suf[h2] = suf[h2 + 1] > v ? suf[h2 + 1] : v;
      }
      for (let hp = 0; hp <= n; hp++) {
        const diff = colSum[hp] - colSum[h1];
        const add = diff > 0 ? diff : 0;
        const v1 = pre[hp] === NEG_INF ? NEG_INF : pre[hp] + add;
        g[hp][h1] = v1 > suf[hp + 1] ? v1 : suf[hp + 1];
      }
    }
    f = g;
  }

  let ans = 0;
  const lastCol = s[n - 1];
  for (let h1 = 0; h1 <= n; h1++) {
    for (let h2 = 0; h2 <= n; h2++) {
      if (f[h1][h2] !== NEG_INF) {
        const diff = lastCol[h2] - lastCol[h1];
        const cand = f[h1][h2] + (diff > 0 ? diff : 0);
        if (cand > ans) ans = cand;
      }
    }
  }
  return ans;
};
