/**
 * @desc see:https://leetcode.com/problems/a-number-after-a-double-reversal/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
var isSameAfterReversals = function (num) {
    return num === 0 || num % 10 !== 0;
};
