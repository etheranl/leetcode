/**
 * @desc see:https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function evenNumberBitwiseORs(nums) {
    return nums.reduce((ans, x)=>x % 2 === 0 ? ans | x : ans, 0);
}
