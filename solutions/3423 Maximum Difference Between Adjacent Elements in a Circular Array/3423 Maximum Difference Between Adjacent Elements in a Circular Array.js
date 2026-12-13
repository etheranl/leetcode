/**
 * @desc see:https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAdjacentDistance(nums) {
    const n = nums.length;
    let ans = Math.abs(nums[0] - nums[n - 1]);
    for(let i = 1; i < n; ++i){
        ans = Math.max(ans, Math.abs(nums[i] - nums[i - 1]));
    }
    return ans;
}
