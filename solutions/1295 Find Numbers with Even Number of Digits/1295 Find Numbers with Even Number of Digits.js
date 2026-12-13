/**
 * @desc see:https://leetcode.com/problems/find-numbers-with-even-number-of-digits/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findNumbers = function (nums) {
    return nums.filter(x => x.toString().length % 2 === 0).length;
};
