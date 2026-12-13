/**
 * @desc see:https://leetcode.com/problems/concatenation-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getConcatenation = function (nums) {
    return [...nums, ...nums];
};
