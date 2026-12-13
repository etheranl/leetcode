/**
 * @desc see:https://leetcode.com/problems/minimum-increment-operations-to-make-array-beautiful/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minIncrementOperations(nums, k) {
    let [f, g, h] = [
        0,
        0,
        0
    ];
    for (const x of nums){
        [f, g, h] = [
            g,
            h,
            Math.min(f, g, h) + Math.max(k - x, 0)
        ];
    }
    return Math.min(f, g, h);
}
