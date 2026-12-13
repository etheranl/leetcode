/**
 * @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var xorAfterQueries = function(nums, queries) {
  const MOD = 1000000007;
  const MOD_BIG = 1000000007n;
  const n = nums.length;
  const arr = Int32Array.from(nums);
  const B = Math.floor(Math.sqrt(n));
  const buckets = Array.from({ length: B + 1 }, () => []);

  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    const l = q[0];
    const r = q[1];
    const k = q[2];
    const v = q[3];
    if (v === 1) continue;
    if (k > B) {
      for (let idx = l; idx <= r; idx += k) {
        arr[idx] = (arr[idx] * v) % MOD;
      }
    } else {
      buckets[k].push(q);
    }
  }

  const invCache = new Int32Array(100001);
  const getInv = (v) => {
    if (invCache[v] !== 0) return invCache[v];
    let base = BigInt(v);
    let exp = MOD_BIG - 2n;
    let res = 1n;
    while (exp > 0n) {
      if (exp & 1n) res = (res * base) % MOD_BIG;
      base = (base * base) % MOD_BIG;
      exp >>= 1n;
    }
    const ans = Number(res);
    invCache[v] = ans;
    return ans;
  };

  const diff = new Int32Array(n);
  for (let k = 1; k <= B; k++) {
    const list = buckets[k];
    if (list.length === 0) continue;
    diff.fill(1);
    for (let i = 0; i < list.length; i++) {
      const q = list[i];
      const l = q[0];
      const r = q[1];
      const v = q[3];
      diff[l] = (diff[l] * v) % MOD;
      const next = l + (Math.floor((r - l) / k) + 1) * k;
      if (next < n) {
        diff[next] = Number((BigInt(diff[next]) * BigInt(getInv(v))) % MOD_BIG);
      }
    }
    for (let i = k; i < n; i++) {
      const prev = diff[i - k];
      if (prev !== 1) {
        diff[i] = diff[i] === 1 ? prev : Number((BigInt(diff[i]) * BigInt(prev)) % MOD_BIG);
      }
    }
    for (let i = 0; i < n; i++) {
      if (diff[i] !== 1) {
        arr[i] = Number((BigInt(arr[i]) * BigInt(diff[i])) % MOD_BIG);
      }
    }
  }

  let xr = 0;
  for (let i = 0; i < n; i++) {
    xr ^= arr[i];
  }
  return xr;
};
