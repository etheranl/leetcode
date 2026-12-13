/**
 * @desc see:https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxArrayValue(nums) {
    for(let i = nums.length - 2; i >= 0; --i){
        if (nums[i] <= nums[i + 1]) {
            nums[i] += nums[i + 1];
        }
    }
    return Math.max(...nums);
}
