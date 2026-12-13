/**
 * @desc see:https://leetcode.com/problems/concatenated-divisibility/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var concatenatedDivisibility = function(nums, k) {
  const n = nums.length;
  const arr = nums.slice().sort((a, b) => a - b);
  const mul = new Int32Array(n);
  const rem = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    let x = arr[i];
    let p = 1 % k;
    while (x > 0) {
      p = (p * 10) % k;
      x = Math.floor(x / 10);
    }
    mul[i] = p;
    rem[i] = arr[i] % k;
  }

  const full = (1 << n) - 1;
  const dp = new Uint8Array((1 << n) * k);
  dp[full * k] = 1;

  for (let mask = full - 1; mask >= 0; mask--) {
    const base = mask * k;
    for (let r = 0; r < k; r++) {
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) continue;
        const nr = (r * mul[i] + rem[i]) % k;
        if (dp[(mask | (1 << i)) * k + nr]) {
          dp[base + r] = 1;
          break;
        }
      }
    }
  }

  if (!dp[0]) return [];

  const res = [];
  let mask = 0;
  let r = 0;
  for (let step = 0; step < n; step++) {
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) continue;
      const nr = (r * mul[i] + rem[i]) % k;
      if (dp[(mask | (1 << i)) * k + nr]) {
        res.push(arr[i]);
        mask |= 1 << i;
        r = nr;
        break;
      }
    }
  }
  return res;
};
