/**
 * @desc see:https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  if (mx === 0) return 0;
  const bits = 32 - Math.clz32(mx);
  const tails = new Int32Array(nums.length);
  let ans = 0;
  for (let b = 0; b < bits; b++) {
    const mask = 1 << b;
    let len = 0;
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      if ((x & mask) === 0) continue;
      let l = 0, r = len;
      while (l < r) {
        const mid = (l + r) >> 1;
        if (tails[mid] >= x) {
          r = mid;
        } else {
          l = mid + 1;
        }
      }
      tails[l] = x;
      if (l === len) len++;
    }
    if (len > ans) ans = len;
  }
  return ans;
};
