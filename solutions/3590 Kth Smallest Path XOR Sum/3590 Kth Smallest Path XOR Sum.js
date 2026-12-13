/**
 * @desc see:https://leetcode.com/problems/kth-smallest-path-xor-sum/description/
 */

/**
 * @param {number[]} par
 * @param {number[]} vals
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthSmallest = function(par, vals, queries) {
  const n = par.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);

  const pathXor = new Int32Array(n);
  const tin = new Int32Array(n);
  const tout = new Int32Array(n);
  const order = new Int32Array(n);
  const subSize = new Int32Array(n);
  const heavy = new Int32Array(n).fill(-1);

  let timer = 0;
  pathXor[0] = vals[0];
  const dfsStk = [0];
  while (dfsStk.length) {
    const u = dfsStk.pop();
    if (u >= 0) {
      tin[u] = timer;
      order[timer++] = u;
      dfsStk.push(~u);
      const ch = children[u];
      for (let i = ch.length - 1; i >= 0; i--) {
        const v = ch[i];
        pathXor[v] = pathXor[u] ^ vals[v];
        dfsStk.push(v);
      }
    } else {
      const node = ~u;
      tout[node] = timer;
      let sz = 1;
      let maxSz = 0;
      let hv = -1;
      const ch = children[node];
      for (let i = 0; i < ch.length; i++) {
        const v = ch[i];
        sz += subSize[v];
        if (subSize[v] > maxSz) {
          maxSz = subSize[v];
          hv = v;
        }
      }
      subSize[node] = sz;
      heavy[node] = hv;
    }
  }

  const sorted = Int32Array.from(pathXor).sort();
  const uniqueVals = [];
  for (let i = 0; i < n; i++) {
    if (i === 0 || sorted[i] !== sorted[i - 1]) uniqueVals.push(sorted[i]);
  }
  const M = uniqueVals.length;
  const valToRank = new Map();
  for (let i = 0; i < M; i++) valToRank.set(uniqueVals[i], i + 1);
  const rank = new Int32Array(n);
  for (let i = 0; i < n; i++) rank[i] = valToRank.get(pathXor[i]);

  const nodeQ = Array.from({ length: n }, () => []);
  for (let i = 0; i < queries.length; i++) {
    nodeQ[queries[i][0]].push(i);
  }

  const freq = new Int32Array(M + 1);
  const bit = new Int32Array(M + 1);
  const maxPow = 1 << (31 - Math.clz32(M));
  let totalDistinct = 0;

  const bitAdd = (i, delta) => {
    for (let x = i; x <= M; x += x & -x) bit[x] += delta;
  };

  const addVal = (r) => {
    if (++freq[r] === 1) {
      totalDistinct++;
      bitAdd(r, 1);
    }
  };

  const removeVal = (r) => {
    if (--freq[r] === 0) {
      totalDistinct--;
      bitAdd(r, -1);
    }
  };

  const findKth = (k) => {
    let pos = 0;
    for (let step = maxPow; step > 0; step >>= 1) {
      const next = pos + step;
      if (next <= M && bit[next] < k) {
        k -= bit[next];
        pos = next;
      }
    }
    return uniqueVals[pos];
  };

  const res = new Array(queries.length);
  const stkNode = [0];
  const stkState = [1];

  while (stkNode.length) {
    const u = stkNode.pop();
    const state = stkState.pop();
    if (state <= 1) {
      stkNode.push(u);
      stkState.push(state + 2);
      const hv = heavy[u];
      if (hv !== -1) {
        stkNode.push(hv);
        stkState.push(1);
      }
      const ch = children[u];
      for (let i = 0; i < ch.length; i++) {
        const v = ch[i];
        if (v === hv) continue;
        stkNode.push(v);
        stkState.push(0);
      }
    } else {
      addVal(rank[u]);
      const hv = heavy[u];
      const ch = children[u];
      for (let i = 0; i < ch.length; i++) {
        const v = ch[i];
        if (v === hv) continue;
        for (let t = tin[v]; t < tout[v]; t++) addVal(rank[order[t]]);
      }
      const qs = nodeQ[u];
      for (let i = 0; i < qs.length; i++) {
        const qi = qs[i];
        const k = queries[qi][1];
        res[qi] = k > totalDistinct ? -1 : findKth(k);
      }
      if (state === 2) {
        for (let t = tin[u]; t < tout[u]; t++) removeVal(rank[order[t]]);
      }
    }
  }

  return res;
};
