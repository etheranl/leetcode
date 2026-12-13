/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestSubsequence(nums) {
    let [xor, cnt0] = [
        0,
        0
    ];
    for (const x of nums){
        xor ^= x;
        cnt0 += x === 0 ? 1 : 0;
    }
    const n = nums.length;
    if (xor) {
        return n;
    }
    if (cnt0 === n) {
        return 0;
    }
    return n - 1;
}
