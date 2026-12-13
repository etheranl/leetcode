/**
 * @desc see:https://leetcode.com/problems/maximum-valid-pair-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxValidPairSum(nums, k) {
    let [ans, x] = [
        0,
        0
    ];
    for(let j = k; j < nums.length; ++j){
        const y = nums[j];
        x = Math.max(x, nums[j - k]);
        ans = Math.max(ans, x + y);
    }
    return ans;
}
