/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxAlternatingSum = function(nums, k) {
  const n = nums.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  const bit0 = new Float64Array(mx + 1);
  const bit1 = new Float64Array(mx + 1);
  const update = (bit, idx, val) => {
    for (let x = idx; x <= mx; x += x & -x) {
      if (val > bit[x]) bit[x] = val;
    }
  };
  const query = (bit, idx) => {
    let res = 0;
    for (let x = idx; x > 0; x -= x & -x) {
      if (bit[x] > res) res = bit[x];
    }
    return res;
  };

  const f0 = new Float64Array(n);
  const f1 = new Float64Array(n);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (i >= k) {
      const prevVal = nums[i - k];
      update(bit0, prevVal, f0[i - k]);
      update(bit1, mx + 1 - prevVal, f1[i - k]);
    }
    const x = nums[i];
    const v0 = x + query(bit1, mx - x);
    const v1 = x + query(bit0, x - 1);
    f0[i] = v0;
    f1[i] = v1;
    if (v0 > ans) ans = v0;
    if (v1 > ans) ans = v1;
  }
  return ans;
};
