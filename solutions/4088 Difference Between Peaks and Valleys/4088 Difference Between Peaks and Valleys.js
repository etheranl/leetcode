/**
 * @desc see:https://leetcode.com/problems/difference-between-peaks-and-valleys/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function peakValleyDifference(nums) {
    let ans = 0;
    for(let i = 1; i < nums.length - 1; i++){
        if (nums[i - 1] < nums[i] && nums[i] > nums[i + 1]) {
            ans += nums[i];
        } else if (nums[i - 1] > nums[i] && nums[i] < nums[i + 1]) {
            ans -= nums[i];
        }
    }
    return ans;
}
