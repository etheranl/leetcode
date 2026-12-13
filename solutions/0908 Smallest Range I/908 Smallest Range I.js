/**
 * @desc see:https://leetcode.com/problems/smallest-range-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function smallestRangeI(nums, k) {
    const mx = Math.max(...nums);
    const mi = Math.min(...nums);
    return Math.max(mx - mi - k * 2, 0);
}
