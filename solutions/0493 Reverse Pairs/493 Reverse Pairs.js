/**
 * @desc see:https://leetcode.com/problems/reverse-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function (nums) {
  const buffer = new Array(nums.length);
  const sort = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sort(lo, mid) + sort(mid, hi);
    for (let i = lo, j = mid; i < mid; i++) {
      while (j < hi && nums[i] > 2 * nums[j]) j++;
      count += j - mid;
    }
    let i = lo, j = mid, k = lo;
    while (i < mid && j < hi) buffer[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    while (i < mid) buffer[k++] = nums[i++];
    while (j < hi) buffer[k++] = nums[j++];
    for (let t = lo; t < hi; t++) nums[t] = buffer[t];
    return count;
  };
  return sort(0, nums.length);
};
