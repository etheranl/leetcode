/**
 * @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countStaircase = function(nums) {
  const n = nums.length;
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  const lookup = new Array(maxVal + 1);
  let result = 0;

  for (let left = n - 1; left >= 0; left--) {
    const v = nums[left];
    let arr = lookup[v];
    if (!arr) {
      arr = [];
      lookup[v] = arr;
    }
    arr.push(left);
    let right = left, d = 0, l = -1, r = n;
    while (right < r && l < r) {
      const idxs = lookup[nums[right]];
      const len = idxs.length;
      if (idxs[len - 1] === right) {
        d++;
        if (len < d) break;
        if (len >= d + 1) {
          const bound = idxs[len - 1 - d];
          if (bound < r) r = bound;
        }
        const need = idxs[len - d];
        if (need > l) l = need;
      }
      if (l <= right) result++;
      right++;
    }
  }
  return result;
};
