/**
 * @desc see:https://leetcode.com/problems/count-of-range-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
var countRangeSum = function (nums, lower, upper) {
  const prefix = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i] + nums[i];
  const buffer = new Array(prefix.length);
  const sort = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sort(lo, mid) + sort(mid, hi);
    let a = mid, b = mid;
    for (let i = lo; i < mid; i++) {
      while (a < hi && prefix[a] - prefix[i] < lower) a++;
      while (b < hi && prefix[b] - prefix[i] <= upper) b++;
      count += b - a;
    }
    let i = lo, j = mid, k = lo;
    while (i < mid && j < hi) buffer[k++] = prefix[i] <= prefix[j] ? prefix[i++] : prefix[j++];
    while (i < mid) buffer[k++] = prefix[i++];
    while (j < hi) buffer[k++] = prefix[j++];
    for (let t = lo; t < hi; t++) prefix[t] = buffer[t];
    return count;
  };
  return sort(0, prefix.length);
};
