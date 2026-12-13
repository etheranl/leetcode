/**
 * @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
function xorAfterQueries(nums, queries) {
    const mod = 1e9 + 7;
    for (const [l, r, k, v] of queries){
        for(let idx = l; idx <= r; idx += k){
            nums[idx] = nums[idx] * v % mod;
        }
    }
    return nums.reduce((acc, x)=>acc ^ x, 0);
}
