/**
 * @desc see:https://leetcode.com/problems/minimize-string-length/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimizedStringLength(s) {
    return new Set(s.split('')).size;
}
