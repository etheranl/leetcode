/**
 * @desc see:https://leetcode.com/problems/find-xor-beauty-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function xorBeauty(nums) {
    return nums.reduce((acc, cur)=>acc ^ cur, 0);
}
