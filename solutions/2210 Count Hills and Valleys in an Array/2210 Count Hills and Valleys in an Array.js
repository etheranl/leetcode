/**
 * @desc see:https://leetcode.com/problems/count-hills-and-valleys-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countHillValley(nums) {
    let ans = 0;
    for(let i = 1, j = 0; i < nums.length - 1; ++i){
        if (nums[i] === nums[i + 1]) {
            continue;
        }
        if (nums[i] > nums[j] && nums[i] > nums[i + 1]) {
            ans++;
        }
        if (nums[i] < nums[j] && nums[i] < nums[i + 1]) {
            ans++;
        }
        j = i;
    }
    return ans;
}
