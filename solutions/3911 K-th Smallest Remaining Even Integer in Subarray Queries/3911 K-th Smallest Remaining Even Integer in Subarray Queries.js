/**
 * @desc see:https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthRemainingInteger = function(nums, queries) {
  const n = nums.length;
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + ((nums[i] & 1) === 0 ? 1 : 0);
  }
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const l = queries[i][0];
    const r = queries[i][1];
    const k = queries[i][2];
    const base = prefix[l];
    let left = l, right = r;
    while (left <= right) {
      const mid = (left + right) >> 1;
      if ((nums[mid] >> 1) < k + (prefix[mid + 1] - base)) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    ans[i] = 2 * (k + (prefix[right + 1] - base));
  }
  return ans;
};
