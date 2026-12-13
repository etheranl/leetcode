/**
 * @desc see:https://leetcode.com/problems/reverse-string-prefix/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function reversePrefix(s, k) {
    return s.slice(0, k).split('').reverse().join('') + s.slice(k);
}
