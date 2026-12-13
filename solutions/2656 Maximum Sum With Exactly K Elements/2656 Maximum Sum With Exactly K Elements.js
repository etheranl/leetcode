/**
 * @desc see:https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximizeSum(nums, k) {
    const x = Math.max(...nums);
    return k * x + k * (k - 1) / 2;
}
