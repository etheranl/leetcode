/**
 * @desc see:https://leetcode.com/problems/sort-array-by-absolute-value/description/
 */

function sortByAbsoluteValue(nums) {
    return nums.sort((a, b)=>Math.abs(a) - Math.abs(b));
}
