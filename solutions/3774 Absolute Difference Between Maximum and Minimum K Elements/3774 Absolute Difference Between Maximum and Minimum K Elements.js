/**
 * @desc see:https://leetcode.com/problems/absolute-difference-between-maximum-and-minimum-k-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function absDifference(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < k; ++i){
        ans += nums.at(-i - 1) - nums[i];
    }
    return ans;
}
