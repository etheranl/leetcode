/**
 * @desc see:https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countElements(nums) {
    const mi = Math.min(...nums);
    const mx = Math.max(...nums);
    return nums.filter((x)=>mi < x && x < mx).length;
}
