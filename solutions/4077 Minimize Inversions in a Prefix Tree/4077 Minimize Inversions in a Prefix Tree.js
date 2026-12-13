/**
 * @desc see:https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} target
 * @return {number}
 */
var minInversions = function(words, target) {
  const K = 10;
  const STRIDE = 11;
  const n = words.length;
  const pos = new Int32Array(n);
  for (let i = 0; i < n; i++) pos[target[i]] = i;

  let maxNodes = 1;
  for (let i = 0; i < n; i++) maxNodes += words[i].length;
  const trie = new Int32Array(maxNodes * STRIDE).fill(-1);
  let nodeCount = 1;

  for (let i = 0; i < n; i++) {
    const w = words[i];
    let curr = 0;
    for (let j = 0; j < w.length; j++) {
      const c = w.charCodeAt(j) - 97;
      let next = trie[curr * STRIDE + c];
      if (next === -1) {
        next = nodeCount++;
        trie[curr * STRIDE + c] = next;
      }
      curr = next;
    }
    trie[curr * STRIDE + K] = i;
  }

  function mergeTwo(a, b) {
    const res = new Int32Array(a.length + b.length);
    let i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
      res[k++] = a[i] < b[j] ? a[i++] : b[j++];
    }
    while (i < a.length) res[k++] = a[i++];
    while (j < b.length) res[k++] = b[j++];
    return res;
  }

  function mergeLists(lists) {
    if (lists.length === 0) return new Int32Array(0);
    let cur = lists;
    while (cur.length > 1) {
      const next = [];
      for (let i = 0; i < cur.length; i += 2) {
        next.push(i + 1 < cur.length ? mergeTwo(cur[i], cur[i + 1]) : cur[i]);
      }
      cur = next;
    }
    return cur[0];
  }

  function lowerBound(arr, x) {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  const cost = new Int32Array(K * K);
  const dp = new Int32Array(1 << K);
  const costTotal = new Int32Array((1 << K) * K);
  const merged = new Array(nodeCount);
  let result = 0;

  for (let u = nodeCount - 1; u >= 0; u--) {
    const base = u * STRIDE;
    const lists = [];
    for (let c = 0; c < K; c++) {
      const v = trie[base + c];
      if (v !== -1) {
        lists.push(merged[v]);
        merged[v] = null;
      }
    }
    const m = lists.length;
    if (m >= 2) {
      for (let a = 0; a < m; a++) {
        const la = lists[a];
        for (let b = a + 1; b < m; b++) {
          const lb = lists[b];
          let cnt = 0, j = 0;
          for (let i = 0; i < la.length; i++) {
            const x = la[i];
            while (j < lb.length && lb[j] < x) j++;
            cnt += j;
          }
          cost[a * m + b] = cnt;
          cost[b * m + a] = la.length * lb.length - cnt;
        }
      }
      const total = 1 << m;
      dp[0] = 0;
      for (let c = 0; c < m; c++) costTotal[c] = 0;
      for (let mask = 1; mask < total; mask++) {
        const low = mask & -mask;
        const a = 31 - Math.clz32(low);
        const prev = mask ^ low;
        const maskOff = mask * m;
        const prevOff = prev * m;
        const aOff = a * m;
        for (let c = 0; c < m; c++) {
          costTotal[maskOff + c] = costTotal[prevOff + c] + cost[aOff + c];
        }
        let mn = 2147483647;
        for (let c = 0; c < m; c++) {
          if (mask & (1 << c)) {
            const p = mask ^ (1 << c);
            const val = dp[p] + costTotal[p * m + c];
            if (val < mn) mn = val;
          }
        }
        dp[mask] = mn;
      }
      result += dp[total - 1];
    }
    const idx = trie[base + K];
    if (idx !== -1) {
      lists.push(Int32Array.of(pos[idx]));
    }
    merged[u] = mergeLists(lists);
    if (idx !== -1) {
      result += lowerBound(merged[u], pos[idx]);
    }
  }
  return result;
};
