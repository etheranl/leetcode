/**
 * @desc see:https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestSubarray(nums) {
    const n = nums.length;
    const left = Array(n + 1).fill(0);
    const right = Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        if (nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }
    for(let i = n - 1; ~i; --i){
        if (nums[i]) {
            right[i] = right[i + 1] + 1;
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans = Math.max(ans, left[i] + right[i + 1]);
    }
    return ans;
}
