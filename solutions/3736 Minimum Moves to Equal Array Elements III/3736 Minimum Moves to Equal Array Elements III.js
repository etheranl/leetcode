/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minMoves(nums) {
    const n = nums.length;
    const mx = Math.max(...nums);
    const s = nums.reduce((a, b)=>a + b, 0);
    return mx * n - s;
}
