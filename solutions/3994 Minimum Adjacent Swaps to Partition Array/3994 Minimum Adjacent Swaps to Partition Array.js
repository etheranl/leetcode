/**
 * @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var minAdjacentSwaps = function(nums, a, b) {
    const MOD = 1000000007;
    let result = 0;
    let cnt1 = 0;
    let cnt2 = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        if (x < a) {
            result = (result + cnt1 + cnt2) % MOD;
        } else if (x <= b) {
            cnt1++;
            result = (result + cnt2) % MOD;
        } else {
            cnt2++;
        }
    }
    return result;
};
