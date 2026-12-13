/**
 * @desc see:https://leetcode.com/problems/count-total-number-of-colored-cells/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function coloredCells(n) {
    return 2 * n * (n - 1) + 1;
}
