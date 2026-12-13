/**
 * @desc see:https://leetcode.com/problems/create-maximum-number/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[]}
 */
var maxNumber = function (nums1, nums2, k) {
  const pick = (nums, count) => {
    const stack = [];
    let drop = nums.length - count;
    for (const num of nums) {
      while (drop > 0 && stack.length && stack[stack.length - 1] < num) {
        stack.pop();
        drop--;
      }
      stack.push(num);
    }
    return stack.slice(0, count);
  };
  const greater = (a, i, b, j) => {
    while (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
    }
    return j === b.length || (i < a.length && a[i] > b[j]);
  };
  const merge = (a, b) => {
    const merged = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) merged.push(greater(a, i, b, j) ? a[i++] : b[j++]);
    return merged;
  };
  let best = new Array(k).fill(0);
  for (let i = Math.max(0, k - nums2.length); i <= Math.min(k, nums1.length); i++) {
    const candidate = merge(pick(nums1, i), pick(nums2, k - i));
    if (greater(candidate, 0, best, 0)) best = candidate;
  }
  return best;
};
