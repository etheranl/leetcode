/**
 * @desc see:https://leetcode.com/problems/count-subarrays-of-length-three-with-a-condition/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countSubarrays(nums) {
    let ans = 0;
    for(let i = 1; i + 1 < nums.length; ++i){
        if ((nums[i - 1] + nums[i + 1]) * 2 === nums[i]) {
            ++ans;
        }
    }
    return ans;
}
