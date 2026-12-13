/**
 * @desc see:https://leetcode.com/problems/maximum-good-subtree-score/description/
 */

/**
 * @param {number[]} vals
 * @param {number[]} par
 * @return {number}
 */
var goodSubtreeSum = function(vals, par) {
  const MOD = 1000000007;
  const n = vals.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);

  const order = new Int32Array(n);
  let head = 0;
  let tail = 0;
  order[tail++] = 0;
  while (head < tail) {
    const u = order[head++];
    const ch = children[u];
    for (let i = 0; i < ch.length; i++) order[tail++] = ch[i];
  }

  const getMask = (x) => {
    let mask = 0;
    while (x > 0) {
      const d = x % 10;
      const bit = 1 << d;
      if (mask & bit) return -1;
      mask |= bit;
      x = Math.floor(x / 10);
    }
    return mask;
  };

  const dpArr = new Array(n);
  const masksArr = new Array(n);
  let ans = 0;

  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    let dpU = new Int32Array(1024);
    let masksU = [];
    const m = getMask(vals[u]);
    if (m !== -1) {
      dpU[m] = vals[u];
      masksU.push(m);
    }

    const ch = children[u];
    for (let ci = 0; ci < ch.length; ci++) {
      const v = ch[ci];
      const dpV = dpArr[v];
      const masksV = masksArr[v];
      dpArr[v] = null;
      masksArr[v] = null;

      if (masksV.length === 0) continue;
      if (masksU.length === 0) {
        dpU = dpV;
        masksU = masksV;
        continue;
      }

      const next = new Int32Array(dpU);
      for (let i = 0; i < masksV.length; i++) {
        const m2 = masksV[i];
        if (dpV[m2] > next[m2]) next[m2] = dpV[m2];
      }

      if (masksU.length * masksV.length <= 60000) {
        for (let i = 0; i < masksU.length; i++) {
          const m1 = masksU[i];
          const v1 = dpU[m1];
          for (let j = 0; j < masksV.length; j++) {
            const m2 = masksV[j];
            if ((m1 & m2) === 0) {
              const sum = v1 + dpV[m2];
              const comb = m1 | m2;
              if (sum > next[comb]) next[comb] = sum;
            }
          }
        }
      } else {
        for (let i = 0; i < masksU.length; i++) {
          const m1 = masksU[i];
          const v1 = dpU[m1];
          const rem = 1023 ^ m1;
          for (let m2 = rem; m2 > 0; m2 = (m2 - 1) & rem) {
            const v2 = dpV[m2];
            if (v2 > 0) {
              const sum = v1 + v2;
              const comb = m1 | m2;
              if (sum > next[comb]) next[comb] = sum;
            }
          }
        }
      }

      dpU = next;
      masksU = [];
      for (let mask = 1; mask < 1024; mask++) {
        if (dpU[mask] > 0) masksU.push(mask);
      }
    }

    let best = 0;
    for (let i = 0; i < masksU.length; i++) {
      const val = dpU[masksU[i]];
      if (val > best) best = val;
    }
    ans = (ans + best) % MOD;
    dpArr[u] = dpU;
    masksArr[u] = masksU;
  }

  return ans;
};
