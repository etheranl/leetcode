/**
 * @desc see:https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function maxSubsequence(nums, k) {
    const n = nums.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>nums[i] - nums[j]);
    return idx.slice(n - k).sort((i, j)=>i - j).map((i)=>nums[i]);
}
