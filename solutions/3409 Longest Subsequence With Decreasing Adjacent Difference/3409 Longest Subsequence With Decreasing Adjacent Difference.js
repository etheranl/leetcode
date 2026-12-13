/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function(nums) {
    let mx = 0;
    for (const x of nums) {
        if (x > mx) mx = x;
    }
    const dp = Array.from({ length: mx }, () => new Int32Array(mx));
    let result = 2;
    for (let x of nums) {
        x -= 1;
        const row = dp[x];
        for (let nx = 0; nx < mx; nx++) {
            const d = nx >= x ? nx - x : x - nx;
            const cand = dp[nx][d] + 1;
            if (cand > row[d]) row[d] = cand;
        }
        for (let d = mx - 2; d >= 0; d--) {
            if (row[d + 1] > row[d]) row[d] = row[d + 1];
        }
        if (row[0] > result) result = row[0];
    }
    return result;
};
