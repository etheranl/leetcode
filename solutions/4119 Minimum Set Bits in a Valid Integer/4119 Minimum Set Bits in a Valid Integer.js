/**
 * @desc see:https://leetcode.com/problems/minimum-set-bits-in-a-valid-integer/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minSetBits = function(nums, k) {
  const n = nums.length;
  const prefix = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    prefix[i] = (i === 0 || i % k === 0) ? nums[i] : (nums[i] & prefix[i - 1]);
  }
  const suffix = new Int32Array(n);
  for (let i = n - 1; i >= 0; i--) {
    suffix[i] = (i === n - 1 || (i + 1) % k === 0) ? nums[i] : (nums[i] & suffix[i + 1]);
  }

  const m = n - k + 1;
  const xs = new Int32Array(m);
  let maxX = 0;
  for (let i = 0; i < m; i++) {
    const x = suffix[i] & prefix[i + k - 1];
    if (x === 0) return -1;
    xs[i] = x;
    if (x > maxX) maxX = x;
  }

  const l = 32 - Math.clz32(maxX);
  const size = 1 << l;
  const dp = new Uint8Array(size);
  for (let i = 0; i < m; i++) dp[xs[i]] = 1;

  for (let bit = 1; bit < size; bit <<= 1) {
    for (let mask = bit; mask < size; mask = (mask + 1) | bit) {
      dp[mask] |= dp[mask ^ bit];
    }
  }

  const cnt = new Uint8Array(size);
  const full = size - 1;
  let result = l;
  for (let y = 1; y < size; y++) {
    const c = cnt[y >> 1] + (y & 1);
    cnt[y] = c;
    if (dp[full ^ y] === 0 && c < result) {
      result = c;
    }
  }
  return result;
};
