/**
 * @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/description/
 */

var powerUpdate = function(nums, p, queries) {
  const all = new Array(nums.length + queries.length);
  for (let i = 0; i < nums.length; i++) all[i] = nums[i];
  for (let i = 0; i < queries.length; i++) all[nums.length + i] = queries[i][0];
  all.sort((a, b) => a - b);

  const vals = [];
  const rank = new Map();
  for (let i = 0; i < all.length; i++) {
    if (i === 0 || all[i] !== all[i - 1]) {
      vals.push(all[i]);
      rank.set(all[i], vals.length);
    }
  }

  const m = vals.length;
  const bit = new Int32Array(m + 1);
  const add = (idx, delta) => {
    for (; idx <= m; idx += idx & -idx) bit[idx] += delta;
  };
  let maxBit = 1;
  while ((maxBit << 1) <= m) maxBit <<= 1;

  for (let i = 0; i < nums.length; i++) {
    add(rank.get(nums[i]), 1);
  }

  const MOD = 1000000007n;
  const modPow = (base, exp) => {
    let res = 1n;
    let b = base % MOD;
    let e = exp;
    while (e > 0) {
      if (e & 1) res = (res * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1;
    }
    return res;
  };

  let total = nums.length;
  let curP = BigInt(p) % MOD;
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const val = queries[i][0], k = queries[i][1];
    add(rank.get(val), 1);
    total++;
    let rem = total - k + 1;
    let idx = 0;
    for (let step = maxBit; step > 0; step >>= 1) {
      const next = idx + step;
      if (next <= m && bit[next] < rem) {
        idx = next;
        rem -= bit[next];
      }
    }
    curP = modPow(curP, vals[idx]);
    ans[i] = Number(curP);
  }
  return ans;
};
