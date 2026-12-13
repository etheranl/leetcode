/**
 * @desc see:https://leetcode.com/problems/check-if-it-is-a-good-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isGoodArray(nums) {
    return nums.reduce(gcd) === 1;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
