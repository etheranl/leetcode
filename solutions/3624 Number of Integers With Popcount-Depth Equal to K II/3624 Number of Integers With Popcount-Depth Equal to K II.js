/**
 * @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/
 */

const DEPTH_3624 = new Uint8Array(64);
for (let i = 2; i < 64; i++) {
  let x = i;
  let pc = 0;
  while (x > 0) {
    x &= x - 1;
    pc++;
  }
  DEPTH_3624[i] = DEPTH_3624[pc] + 1;
}

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var popcountDepth = function(nums, queries) {
  const popcount32 = (v) => {
    v = v - ((v >>> 1) & 0x55555555);
    v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
    return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
  };

  const getDepth = (x) => {
    if (x === 1) return 0;
    const lo = x >>> 0;
    const hi = Math.floor(x / 4294967296);
    return DEPTH_3624[popcount32(lo) + popcount32(hi)] + 1;
  };

  const n = nums.length;
  const MAX_K = 5;
  const bits = Array.from({ length: MAX_K + 1 }, () => new Int32Array(n + 1));

  const add = (bit, idx, delta) => {
    for (let i = idx + 1; i <= n; i += i & -i) {
      bit[i] += delta;
    }
  };

  const query = (bit, idx) => {
    let sum = 0;
    for (let i = idx + 1; i > 0; i -= i & -i) {
      sum += bit[i];
    }
    return sum;
  };

  const depths = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const d = getDepth(nums[i]);
    depths[i] = d;
    if (d <= MAX_K) add(bits[d], i, 1);
  }

  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const l = q[1];
      const r = q[2];
      const k = q[3];
      ans.push(k <= MAX_K ? query(bits[k], r) - query(bits[k], l - 1) : 0);
    } else {
      const idx = q[1];
      const val = q[2];
      const oldD = depths[idx];
      const newD = getDepth(val);
      if (newD !== oldD) {
        if (oldD <= MAX_K) add(bits[oldD], idx, -1);
        if (newD <= MAX_K) add(bits[newD], idx, 1);
        depths[idx] = newD;
      }
    }
  }
  return ans;
};
