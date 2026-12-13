/**
 * @desc see:https://leetcode.com/problems/maximum-ascending-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxAscendingSum(nums) {
    const n = nums.length;
    let res = nums[0];
    let sum = nums[0];
    for(let i = 1; i < n; i++){
        if (nums[i] <= nums[i - 1]) {
            res = Math.max(res, sum);
            sum = 0;
        }
        sum += nums[i];
    }
    return Math.max(res, sum);
}
