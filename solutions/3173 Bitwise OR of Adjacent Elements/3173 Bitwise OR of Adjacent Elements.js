/**
 * @desc see:https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/
 */

function orArray(nums) {
    return nums.slice(0, -1).map((v, i)=>v | nums[i + 1]);
}
