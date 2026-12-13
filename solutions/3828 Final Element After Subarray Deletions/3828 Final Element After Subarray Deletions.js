/**
 * @desc see:https://leetcode.com/problems/final-element-after-subarray-deletions/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function finalElement(nums) {
    return Math.max(nums.at(0), nums.at(-1));
}
