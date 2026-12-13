/**
 * @desc see:https://leetcode.com/problems/largest-even-number/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function largestEven(s) {
    return s.replace(/1+$/, '');
}
