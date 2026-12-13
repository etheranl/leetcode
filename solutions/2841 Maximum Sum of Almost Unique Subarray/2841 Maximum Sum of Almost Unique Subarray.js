/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function maxSum(nums, m, k) {
    const n = nums.length;
    const cnt = new Map();
    let s = 0;
    for(let i = 0; i < k; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
        s += nums[i];
    }
    let ans = cnt.size >= m ? s : 0;
    for(let i = k; i < n; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
        cnt.set(nums[i - k], cnt.get(nums[i - k]) - 1);
        if (cnt.get(nums[i - k]) === 0) {
            cnt.delete(nums[i - k]);
        }
        s += nums[i] - nums[i - k];
        if (cnt.size >= m) {
            ans = Math.max(ans, s);
        }
    }
    return ans;
}
