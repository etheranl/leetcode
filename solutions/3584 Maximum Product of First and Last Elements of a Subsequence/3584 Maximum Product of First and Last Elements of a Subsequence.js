/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @return {number}
 */
function maximumProduct(nums, m) {
    let ans = Number.MIN_SAFE_INTEGER;
    let mx = Number.MIN_SAFE_INTEGER;
    let mi = Number.MAX_SAFE_INTEGER;
    for(let i = m - 1; i < nums.length; i++){
        const x = nums[i];
        const y = nums[i - m + 1];
        mi = Math.min(mi, y);
        mx = Math.max(mx, y);
        ans = Math.max(ans, x * mi, x * mx);
    }
    return ans;
}
