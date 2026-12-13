/**
 * @desc see:https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumOperations(nums) {
    const s = new Set(nums);
    s.delete(0);
    return s.size;
}
