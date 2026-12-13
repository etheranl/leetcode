/**
 * @desc see:https://leetcode.com/problems/sum-of-variable-length-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function subarraySum(nums) {
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += s[i + 1] - s[Math.max(0, i - nums[i])];
    }
    return ans;
}
