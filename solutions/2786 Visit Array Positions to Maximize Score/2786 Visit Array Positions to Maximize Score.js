/**
 * @desc see:https://leetcode.com/problems/visit-array-positions-to-maximize-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
function maxScore(nums, x) {
    const f = Array(2).fill(-Infinity);
    f[nums[0] & 1] = nums[0];
    for(let i = 1; i < nums.length; ++i){
        const v = nums[i];
        f[v & 1] = Math.max(f[v & 1], f[v & 1 ^ 1] - x) + v;
    }
    return Math.max(...f);
}
