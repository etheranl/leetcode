/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    return nums.filter((x)=>x < k).length;
}
