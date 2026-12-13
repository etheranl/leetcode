/**
 * @desc see:https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMaxK(nums) {
    let ans = -1;
    const s = new Set(nums);
    for (const x of s){
        if (s.has(-x)) {
            ans = Math.max(ans, x);
        }
    }
    return ans;
}
