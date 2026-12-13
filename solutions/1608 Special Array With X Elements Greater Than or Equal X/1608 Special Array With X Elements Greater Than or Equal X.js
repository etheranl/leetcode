/**
 * @desc see:https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function specialArray(nums) {
    const n = nums.length;
    for(let i = 0; i <= n; i++){
        if (i === nums.reduce((r, v)=>r + (v >= i ? 1 : 0), 0)) {
            return i;
        }
    }
    return -1;
}
