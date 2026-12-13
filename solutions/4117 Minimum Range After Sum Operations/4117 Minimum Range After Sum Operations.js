/**
 * @desc see:https://leetcode.com/problems/minimum-range-after-sum-operations/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
function minRange(a, b, c) {
    const nums = [
        a,
        b,
        c
    ].sort((a, b)=>a - b);
    return Math.min(nums[2] - nums[0], nums[1]);
}
