/**
 * @desc see:https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/
 */

/**
 * @param {number} l
 * @param {number} n
 * @param {number} k
 * @param {number[]} position
 * @param {number[]} time
 * @return {number}
 */
var minTravelTime = function(l, n, k, position, time) {
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + time[i];

  let dp = Array.from({ length: n }, () => new Map());
  dp[0].set(time[0], 0);

  for (let cnt = 2; cnt <= n - k; cnt++) {
    const next = Array.from({ length: n }, () => new Map());
    const maxI = cnt - 1 + k;
    for (let i = cnt - 1; i <= maxI; i++) {
      const targetMap = next[i];
      for (let j = cnt - 2; j < i; j++) {
        const srcMap = dp[j];
        if (srcMap.size === 0) continue;
        const dist = position[i] - position[j];
        const nt = prefix[i + 1] - prefix[j + 1];
        let best = targetMap.has(nt) ? targetMap.get(nt) : Infinity;
        for (const [t, cost] of srcMap) {
          const cand = cost + dist * t;
          if (cand < best) best = cand;
        }
        targetMap.set(nt, best);
      }
    }
    dp = next;
  }

  let ans = Infinity;
  for (const cost of dp[n - 1].values()) {
    if (cost < ans) ans = cost;
  }
  return ans;
};
