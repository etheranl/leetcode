/**
 * @desc see:https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumMedianSum(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let ans = 0;
    for(let i = n / 3; i < n; i += 2){
        ans += nums[i];
    }
    return ans;
}
