/**
 * @desc see:https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/description/
 */

/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countValidSubsets = function(parent, nums, k) {
  const MOD = 1000000007;
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let v = 1; v < n; v++) {
    adj[parent[v]].push(v);
  }

  const merge = (a, b) => {
    const res = new Int32Array(k);
    for (let i = 0; i < k; i++) {
      const ai = a[i];
      if (ai === 0) continue;
      const aHi = ai >>> 15;
      const aLo = ai & 32767;
      for (let j = 0; j < k; j++) {
        const bj = b[j];
        if (bj === 0) continue;
        let t = i + j;
        if (t >= k) t -= k;
        res[t] = (res[t] + ((aHi * bj) % MOD) * 32768 + aLo * bj) % MOD;
      }
    }
    return res;
  };

  const dp0 = new Array(n);
  const dp1 = new Array(n);
  const sumChild = new Int32Array(k);

  for (let u = n - 1; u >= 0; u--) {
    let cur0 = new Int32Array(k);
    let cur1 = new Int32Array(k);
    cur0[0] = 1;
    cur1[nums[u] % k] = 1;
    const children = adj[u];
    for (let idx = 0; idx < children.length; idx++) {
      const v = children[idx];
      const c0 = dp0[v], c1 = dp1[v];
      for (let r = 0; r < k; r++) {
        let s = c0[r] + c1[r];
        if (s >= MOD) s -= MOD;
        sumChild[r] = s;
      }
      cur0 = merge(cur0, sumChild);
      cur1 = merge(cur1, c0);
      dp0[v] = null;
      dp1[v] = null;
    }
    dp0[u] = cur0;
    dp1[u] = cur1;
  }

  return (dp0[0][0] + dp1[0][0] - 1 + MOD) % MOD;
};
