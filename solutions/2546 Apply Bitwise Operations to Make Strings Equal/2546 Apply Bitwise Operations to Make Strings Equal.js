/**
 * @desc see:https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/
 */

/**
 * @param {string} s
 * @param {string} target
 * @return {boolean}
 */
function makeStringsEqual(s, target) {
    return s.includes('1') === target.includes('1');
}
