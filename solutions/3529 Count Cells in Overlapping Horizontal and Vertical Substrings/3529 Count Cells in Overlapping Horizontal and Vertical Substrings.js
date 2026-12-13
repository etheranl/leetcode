/**
 * @desc see:https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/
 */

/**
 * @param {character[][]} grid
 * @param {string} pattern
 * @return {number}
 */
var countCells = function(grid, pattern) {
  const m = grid.length;
  const n = grid[0].length;
  const total = m * n;
  const p = pattern.length;
  const buf = new Uint8Array(p + 1 + total);
  for (let i = 0; i < p; i++) buf[i] = pattern.charCodeAt(i);
  buf[p] = 0;

  const markMatches = (horizontal) => {
    let idx = p + 1;
    if (horizontal) {
      for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) buf[idx++] = grid[r][c].charCodeAt(0);
      }
    } else {
      for (let c = 0; c < n; c++) {
        for (let r = 0; r < m; r++) buf[idx++] = grid[r][c].charCodeAt(0);
      }
    }

    const len = buf.length;
    const z = new Int32Array(len);
    for (let i = 1, l = 0, r = 0; i < len; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < len && buf[z[i]] === buf[i + z[i]]) z[i]++;
      if (i + z[i] - 1 > r) {
        l = i;
        r = i + z[i] - 1;
      }
    }

    const marked = new Uint8Array(total);
    let curr = 0;
    const offset = p + 1;
    for (let i = offset; i < len; i++) {
      if (z[i] < p) continue;
      const start = i - offset;
      if (curr < start) curr = start;
      const end = start + p;
      while (curr < end) marked[curr++] = 1;
    }
    return marked;
  };

  const hMark = markMatches(true);
  const vMark = markMatches(false);
  let ans = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (hMark[r * n + c] && vMark[c * m + r]) ans++;
    }
  }
  return ans;
};
