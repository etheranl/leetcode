/**
 * @desc see:https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumSum(nums) {
    let ans = 0;
    const n = nums.length;
    for(let k = 1; k <= n; ++k){
        let t = 0;
        for(let j = 1; k * j * j <= n; ++j){
            t += nums[k * j * j - 1];
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
