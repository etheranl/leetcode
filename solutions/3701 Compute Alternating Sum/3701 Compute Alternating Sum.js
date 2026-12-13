/**
 * @desc see:https://leetcode.com/problems/compute-alternating-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function alternatingSum(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        ans += i % 2 === 0 ? nums[i] : -nums[i];
    }
    return ans;
}
