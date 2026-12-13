/**
 * @desc see:https://leetcode.com/problems/distinct-gate-paths-to-lca/description/
 */

var distinctPaths = function(n, parent, gates, queries) {
  const MOD = 1000000007;
  const mulMod = (a, b) => (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;

  const adj = Array.from({ length: n }, () => []);
  for (let u = 0; u < n; u++) {
    if (parent[u] !== -1) adj[parent[u]].push(u);
  }

  const depth = new Int32Array(n);
  const stk = [0];
  while (stk.length > 0) {
    const u = stk.pop();
    const children = adj[u];
    const d = depth[u] + 1;
    for (let i = 0; i < children.length; i++) {
      const v = children[i];
      depth[v] = d;
      stk.push(v);
    }
  }

  const LOG = n <= 1 ? 1 : (32 - Math.clz32(n - 1));
  const totalSize = LOG * n;
  const par = new Int32Array(totalSize).fill(-1);
  const cBB = new Int32Array(totalSize);
  const cBR = new Int32Array(totalSize);
  const cRB = new Int32Array(totalSize);
  const cRR = new Int32Array(totalSize);

  for (let u = 0; u < n; u++) {
    par[u] = parent[u];
    const g = gates[u];
    cBB[u] = g[1] % MOD;
    cBR[u] = g[2] % MOD;
    cRB[u] = g[2] % MOD;
    cRR[u] = g[0] % MOD;
  }

  for (let k = 1; k < LOG; k++) {
    const prevOff = (k - 1) * n;
    const curOff = k * n;
    for (let u = 0; u < n; u++) {
      const p = par[prevOff + u];
      if (p === -1) continue;
      par[curOff + u] = par[prevOff + p];
      const i1 = prevOff + u;
      const i2 = prevOff + p;
      const xBB = cBB[i1], xBR = cBR[i1], xRB = cRB[i1], xRR = cRR[i1];
      const yBB = cBB[i2], yBR = cBR[i2], yRB = cRB[i2], yRR = cRR[i2];
      cBB[curOff + u] = (mulMod(xBB, yBB) + mulMod(xBR, yRB)) % MOD;
      cBR[curOff + u] = (mulMod(xBB, yBR) + mulMod(xBR, yRR)) % MOD;
      cRB[curOff + u] = (mulMod(xRB, yBB) + mulMod(xRR, yRB)) % MOD;
      cRR[curOff + u] = (mulMod(xRB, yBR) + mulMod(xRR, yRR)) % MOD;
    }
  }

  const lca = (a, b) => {
    if (depth[a] < depth[b]) {
      const tmp = a; a = b; b = tmp;
    }
    let d = depth[a] - depth[b];
    for (let k = 0; d > 0; k++, d >>= 1) {
      if (d & 1) a = par[k * n + a];
    }
    if (a === b) return a;
    for (let k = LOG - 1; k >= 0; k--) {
      const off = k * n;
      if (par[off + a] !== par[off + b]) {
        a = par[off + a];
        b = par[off + b];
      }
    }
    return par[a];
  };

  const count = (u, card, t) => {
    if (u === t) return 1;
    let d = depth[u] - depth[t];
    let b = card === 0 ? 1 : 0;
    let r = card === 1 ? 1 : 0;
    for (let k = 0; d > 0; k++, d >>= 1) {
      if (!(d & 1)) continue;
      const idx = k * n + u;
      const nb = (mulMod(b, cBB[idx]) + mulMod(r, cRB[idx])) % MOD;
      const nr = (mulMod(b, cBR[idx]) + mulMod(r, cRR[idx])) % MOD;
      b = nb;
      r = nr;
      u = par[idx];
    }
    return (b + r) % MOD;
  };

  let result = 0;
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    const l = lca(q[0], q[2]);
    const ways = mulMod(count(q[0], q[1], l), count(q[2], q[3], l));
    result ^= ways;
  }
  return result;
};
