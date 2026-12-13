/**
 * @desc see:https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {boolean[]}
 */
var findAnswer = function(parent, s) {
  const n = s.length;
  const g = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) {
    g[parent[i]].push(i);
  }

  const start = new Int32Array(n);
  const end = new Int32Array(n);
  const dfsChars = new Int32Array(n);
  const stack = new Int32Array(n);
  const childIdx = new Int32Array(n);

  let sp = 1;
  let timer = 0;
  stack[0] = 0;
  start[0] = 0;

  while (sp > 0) {
    const u = stack[sp - 1];
    const ci = childIdx[u];
    const children = g[u];
    if (ci < children.length) {
      childIdx[u] = ci + 1;
      const v = children[ci];
      start[v] = timer;
      stack[sp++] = v;
    } else {
      sp--;
      dfsChars[timer] = s.charCodeAt(u);
      end[u] = timer;
      timer++;
    }
  }

  const m = 2 * n + 3;
  const t = new Int32Array(m);
  t[0] = 1;
  t[m - 1] = 2;
  for (let i = 0; i < n; i++) {
    t[2 * i + 2] = dfsChars[i];
  }

  const rad = new Int32Array(m);
  let center = 0;
  let right = 0;
  for (let i = 1; i < m - 1; i++) {
    if (i < right) {
      const mirror = 2 * center - i;
      rad[i] = Math.min(right - i, rad[mirror]);
    }
    while (t[i + rad[i] + 1] === t[i - rad[i] - 1]) {
      rad[i]++;
    }
    if (i + rad[i] > right) {
      center = i;
      right = i + rad[i];
    }
  }

  const ans = new Array(n);
  for (let i = 0; i < n; i++) {
    const l = start[i];
    const r = end[i];
    ans[i] = rad[l + r + 2] >= r - l + 1;
  }
  return ans;
};
