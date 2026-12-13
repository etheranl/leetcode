/**
 * @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-i/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function addedInteger(nums1, nums2) {
    return Math.min(...nums2) - Math.min(...nums1);
}
