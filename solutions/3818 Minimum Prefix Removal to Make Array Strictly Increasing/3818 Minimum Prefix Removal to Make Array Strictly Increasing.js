/**
 * @desc see:https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumPrefixLength(nums) {
    for(let i = nums.length - 1; i; --i){
        if (nums[i - 1] >= nums[i]) {
            return i;
        }
    }
    return 0;
}
