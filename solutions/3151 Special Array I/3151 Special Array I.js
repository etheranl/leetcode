/**
 * @desc see:https://leetcode.com/problems/special-array-i/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isArraySpecial(nums) {
    for(let i = 1; i < nums.length; ++i){
        if (nums[i] % 2 === nums[i - 1] % 2) {
            return false;
        }
    }
    return true;
}
