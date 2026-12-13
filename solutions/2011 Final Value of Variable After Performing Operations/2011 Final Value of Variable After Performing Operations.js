/**
 * @desc see:https://leetcode.com/problems/final-value-of-variable-after-performing-operations/description/
 */

/**
 * @param {string[]} operations
 * @return {number}
 */
var finalValueAfterOperations = function (operations) {
    return operations.reduce((acc, op) => acc + (op[1] === '+' ? 1 : -1), 0);
};
