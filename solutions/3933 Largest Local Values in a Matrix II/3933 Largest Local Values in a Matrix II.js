/**
 * @desc see:https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number}
 */
var countLocalMaximums = function(matrix) {
  const n = matrix.length, m = matrix[0].length;
  const logn = 31 - Math.clz32(n);
  const logm = 31 - Math.clz32(m);
  const stride = logm + 1;
  const st = new Array((logn + 1) * stride);
  const nm = n * m;

  const base = new Int32Array(nm);
  for (let r = 0; r < n; r++) {
    const row = matrix[r];
    const off = r * m;
    for (let c = 0; c < m; c++) base[off + c] = row[c];
  }
  st[0] = base;

  for (let j = 1; j <= logm; j++) {
    const prev = st[j - 1];
    const cur = new Int32Array(nm);
    const half = 1 << (j - 1);
    const limit = m - (1 << j);
    for (let r = 0; r < n; r++) {
      const off = r * m;
      for (let c = 0; c <= limit; c++) {
        const a = prev[off + c], b = prev[off + c + half];
        cur[off + c] = a > b ? a : b;
      }
    }
    st[j] = cur;
  }

  for (let i = 1; i <= logn; i++) {
    const halfRow = (1 << (i - 1)) * m;
    const rLimit = n - (1 << i);
    for (let j = 0; j <= logm; j++) {
      const prev = st[(i - 1) * stride + j];
      const cur = new Int32Array(nm);
      const cLimit = m - (1 << j);
      for (let r = 0; r <= rLimit; r++) {
        const off = r * m;
        for (let c = 0; c <= cLimit; c++) {
          const a = prev[off + c], b = prev[off + halfRow + c];
          cur[off + c] = a > b ? a : b;
        }
      }
      st[i * stride + j] = cur;
    }
  }

  const query = (r1, c1, r2, c2) => {
    const i = 31 - Math.clz32(r2 - r1 + 1);
    const j = 31 - Math.clz32(c2 - c1 + 1);
    const tab = st[i * stride + j];
    const r2s = r2 - (1 << i) + 1;
    const c2s = c2 - (1 << j) + 1;
    const a = tab[r1 * m + c1];
    const b = tab[r1 * m + c2s];
    const c = tab[r2s * m + c1];
    const d = tab[r2s * m + c2s];
    const m1 = a > b ? a : b;
    const m2 = c > d ? c : d;
    return m1 > m2 ? m1 : m2;
  };

  let result = 0;
  for (let r = 0; r < n; r++) {
    const row = matrix[r];
    for (let c = 0; c < m; c++) {
      const x = row[c];
      if (x === 0) continue;
      const r1 = r - x > 0 ? r - x : 0;
      const r2 = r + x < n - 1 ? r + x : n - 1;
      const c1 = c - x > 0 ? c - x : 0;
      const c2 = c + x < m - 1 ? c + x : m - 1;
      const tl = r - x >= 0 && c - x >= 0;
      const tr = r - x >= 0 && c + x <= m - 1;
      const bl = r + x <= n - 1 && c - x >= 0;
      const br = r + x <= n - 1 && c + x <= m - 1;
      const q1 = query(r1, c1 + (tl || bl ? 1 : 0), r2, c2 - (tr || br ? 1 : 0));
      if (q1 > x) continue;
      const q2 = query(r1 + (tl || tr ? 1 : 0), c1, r2 - (bl || br ? 1 : 0), c2);
      if (q2 <= x) result++;
    }
  }
  return result;
};
