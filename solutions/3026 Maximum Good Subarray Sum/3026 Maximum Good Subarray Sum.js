/**
 * @desc see:https://leetcode.com/problems/maximum-good-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumSubarraySum(nums, k) {
    const p = new Map();
    p.set(nums[0], 0);
    let ans = -Infinity;
    let s = 0;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        s += nums[i];
        if (p.has(nums[i] - k)) {
            ans = Math.max(ans, s - p.get(nums[i] - k));
        }
        if (p.has(nums[i] + k)) {
            ans = Math.max(ans, s - p.get(nums[i] + k));
        }
        if (i + 1 < n && (!p.has(nums[i + 1]) || p.get(nums[i + 1]) > s)) {
            p.set(nums[i + 1], s);
        }
    }
    return ans === -Infinity ? 0 : ans;
}
