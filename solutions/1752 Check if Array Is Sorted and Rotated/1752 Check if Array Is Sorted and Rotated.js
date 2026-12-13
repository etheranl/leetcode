/**
 * @desc see:https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function check(nums) {
    const n = nums.length;
    return nums.reduce((cnt, x, i)=>cnt + (x > nums[(i + 1) % n] ? 1 : 0), 0) <= 1;
}
