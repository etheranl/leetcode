/**
 * @desc see:https://leetcode.com/problems/number-of-stable-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countStableSubsequences = function(nums) {
    const MOD = 1000000007;
    let e1 = 0, e2 = 0, o1 = 0, o2 = 0;
    for (let i = 0; i < nums.length; i++) {
        if ((nums[i] & 1) === 0) {
            e2 = (e2 + e1) % MOD;
            e1 = (e1 + 1 + o1 + o2) % MOD;
        } else {
            o2 = (o2 + o1) % MOD;
            o1 = (o1 + 1 + e1 + e2) % MOD;
        }
    }
    return (e1 + e2 + o1 + o2) % MOD;
};
