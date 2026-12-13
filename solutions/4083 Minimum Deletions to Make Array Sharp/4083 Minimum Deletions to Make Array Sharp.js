/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minDeletions(nums) {
    let ans = 0;
    for(let i = 1; i < nums.length; ++i){
        if (nums[i] === nums[i - 1]) {
            ++ans;
        }
    }
    return ans;
}
