/**
 * @desc see:https://leetcode.com/problems/check-ascii-palindromic/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindromic(s) {
    const t = [
        ...s
    ].map((c)=>c.charCodeAt(0).toString(2).padStart(8, '0')).join('');
    return t === [
        ...t
    ].reverse().join('');
}
