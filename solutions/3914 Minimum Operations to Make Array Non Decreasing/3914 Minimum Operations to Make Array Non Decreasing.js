/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    for(let i = 1; i < nums.length; ++i){
        ans += Math.max(nums[i - 1] - nums[i], 0);
    }
    return ans;
}
