/**
 * @desc see:https://leetcode.com/problems/check-if-the-number-is-fascinating/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function isFascinating(n) {
    const s = `${n}${n * 2}${n * 3}`;
    return s.split('').sort().join('') === '123456789';
}
