/**
 * @desc see:https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function hasTrailingZeros(nums) {
    let cnt = 0;
    for (const x of nums){
        cnt += x & 1 ^ 1;
    }
    return cnt >= 2;
}
