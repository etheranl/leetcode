/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-path-in-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} label
 * @return {number}
 */
var maxLen = function(n, edges, label) {
  const cnt = new Int32Array(26);
  const codes = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const c = label.charCodeAt(i) - 97;
    codes[i] = c;
    cnt[c]++;
  }
  let maxPossible = 0;
  let hasOdd = false;
  for (let i = 0; i < 26; i++) {
    maxPossible += (cnt[i] >> 1) << 1;
    if (cnt[i] & 1) hasOdd = true;
  }
  if (hasOdd) maxPossible++;
  if (maxPossible <= 1 || edges.length === (n * (n - 1)) / 2) {
    return maxPossible;
  }

  const adj = Array.from({ length: n }, () => []);
  const adjCharMask = Array.from({ length: n }, () => new Int32Array(26));
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    adjCharMask[u][codes[v]] |= 1 << v;
    adjCharMask[v][codes[u]] |= 1 << u;
  }

  const totalMasks = 1 << n;
  const popcount = new Uint8Array(totalMasks);
  for (let m = 1; m < totalMasks; m++) {
    popcount[m] = popcount[m >> 1] + (m & 1);
  }

  const visited = new Uint8Array(totalMasks * n * n);
  const maxStates = n + ((n * (n - 1)) >> 1) * (1 << Math.max(0, n - 2)) + 16;
  const q = new Int32Array(maxStates);
  let head = 0;
  let tail = 0;

  for (let u = 0; u < n; u++) {
    const mask = 1 << u;
    visited[(mask * n + u) * n + u] = 1;
    q[tail++] = (mask << 8) | (u << 4) | u;
  }

  let result = 1;
  for (const [u, v] of edges) {
    if (codes[u] === codes[v]) {
      if (maxPossible === 2) return 2;
      result = 2;
      const a = u < v ? u : v;
      const b = u < v ? v : u;
      const mask = (1 << a) | (1 << b);
      const idx = (mask * n + a) * n + b;
      if (!visited[idx]) {
        visited[idx] = 1;
        q[tail++] = (mask << 8) | (a << 4) | b;
      }
    }
  }

  while (head < tail) {
    const state = q[head++];
    const mask = state >> 8;
    const curLen = popcount[mask];
    if (curLen + 2 > maxPossible) continue;
    const u = (state >> 4) & 15;
    const v = state & 15;

    const unvisited = ~mask;
    const neighborsU = adj[u];
    const maskVByChar = adjCharMask[v];
    for (let i = 0; i < neighborsU.length; i++) {
      const nu = neighborsU[i];
      const bitU = 1 << nu;
      if (mask & bitU) continue;
      let nvMask = maskVByChar[codes[nu]] & unvisited & ~bitU;
      while (nvMask !== 0) {
        const lb = nvMask & -nvMask;
        nvMask ^= lb;
        const nv = 31 - Math.clz32(lb);
        const a = nu < nv ? nu : nv;
        const b = nu < nv ? nv : nu;
        const nmask = mask | bitU | lb;
        const idx = (nmask * n + a) * n + b;
        if (!visited[idx]) {
          const nextLen = curLen + 2;
          if (nextLen === maxPossible) return maxPossible;
          if (nextLen > result) result = nextLen;
          visited[idx] = 1;
          q[tail++] = (nmask << 8) | (a << 4) | b;
        }
      }
    }
  }
  return result;
};
