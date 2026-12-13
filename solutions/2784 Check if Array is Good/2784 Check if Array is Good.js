/**
 * @desc see:https://leetcode.com/problems/check-if-array-is-good/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isGood(nums) {
    const n = nums.length - 1;
    const cnt = Array(201).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    if (cnt[n] !== 2) {
        return false;
    }
    for(let i = 1; i < n; ++i){
        if (cnt[i] !== 1) {
            return false;
        }
    }
    return true;
}
