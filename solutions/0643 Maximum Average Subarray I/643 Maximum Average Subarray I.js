/**
 * @desc see:https://leetcode.com/problems/maximum-average-subarray-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function findMaxAverage(nums, k) {
    let s = 0;
    for(let i = 0; i < k; ++i){
        s += nums[i];
    }
    let ans = s;
    for(let i = k; i < nums.length; ++i){
        s += nums[i] - nums[i - k];
        ans = Math.max(ans, s);
    }
    return ans / k;
}
