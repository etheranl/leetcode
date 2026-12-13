/**
 * @desc see:https://leetcode.com/problems/maximum-xor-of-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxXorSubsequences = function(nums) {
    const basis = new Int32Array(31);
    for (let x of nums) {
        for (let i = 30; i >= 0; i--) {
            if (!((x >> i) & 1)) continue;
            if (basis[i] === 0) {
                basis[i] = x;
                break;
            }
            x ^= basis[i];
        }
    }
    let ans = 0;
    for (let i = 30; i >= 0; i--) {
        if ((ans ^ basis[i]) > ans) ans ^= basis[i];
    }
    return ans;
};
