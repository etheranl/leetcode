/**
 * @desc see:https://leetcode.com/problems/minimum-value-of-merged-integers/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minMergedInteger(nums) {
    let ans = Number.MAX_SAFE_INTEGER;
    for(let i = 0; i < nums.length; i += 2){
        ans = Math.min(ans, Number(String(nums[i]) + nums[i + 1]));
    }
    return ans;
}
