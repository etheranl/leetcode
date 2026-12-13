/**
 * @desc see:https://leetcode.com/problems/minimum-score-by-changing-two-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimizeSum(nums) {
    nums.sort((x, y)=>x - y);
    const n = nums.length;
    const a = nums[n - 3] - nums[0];
    const b = nums[n - 2] - nums[1];
    const c = nums[n - 1] - nums[2];
    return Math.min(a, b, c);
}
