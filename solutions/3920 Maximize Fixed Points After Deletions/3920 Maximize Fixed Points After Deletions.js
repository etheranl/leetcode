/**
 * @desc see:https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFixedPoints = function(nums) {
  const pairs = [];
  for (let i = 0; i < nums.length; i++) {
    const d = i - nums[i];
    if (d >= 0) {
      pairs.push([d, nums[i]]);
    }
  }
  pairs.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const tails = [];
  for (let i = 0; i < pairs.length; i++) {
    const x = pairs[i][1];
    let l = 0, r = tails.length;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (tails[mid] >= x) {
        r = mid;
      } else {
        l = mid + 1;
      }
    }
    if (l === tails.length) {
      tails.push(x);
    } else {
      tails[l] = x;
    }
  }
  return tails.length;
};
