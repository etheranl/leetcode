/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} forbidden
 * @return {number}
 */
var minSwaps = function(nums, forbidden) {
  const n = nums.length;
  let m = -1, vote = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] !== forbidden[i]) continue;
    if (vote === 0) m = nums[i];
    vote += nums[i] === m ? 1 : -1;
  }
  let cnt = 0, cntM = 0, bal = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] !== forbidden[i]) {
      if (nums[i] !== m && forbidden[i] !== m) bal++;
    } else {
      cnt++;
      if (nums[i] !== m) {
        bal++;
      } else {
        bal--;
        cntM++;
      }
    }
  }
  return bal >= 0 ? Math.max(cntM, (cnt + 1) >> 1) : -1;
};
