/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    let max = 0;
    for (const v of nums){
        ans += Math.max(0, max + 1 - v);
        max = Math.max(max + 1, v);
    }
    return ans;
}
