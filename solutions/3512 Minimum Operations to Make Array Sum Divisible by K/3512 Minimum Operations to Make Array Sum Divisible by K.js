/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    return nums.reduce((acc, x)=>acc + x, 0) % k;
}
