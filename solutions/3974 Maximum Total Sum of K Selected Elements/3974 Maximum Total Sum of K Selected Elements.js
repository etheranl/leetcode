/**
 * @desc see:https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} mul
 * @return {number}
 */
function maxSum(nums, k, mul) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let ans = 0;
    for(let i = n - 1; i >= n - k; i--){
        const m = Math.max(1, mul);
        ans += nums[i] * m;
        mul--;
    }
    return ans;
}
