/**
 * @desc see:https://leetcode.com/problems/maximum-odd-binary-number/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function maximumOddBinaryNumber(s) {
    const cnt = s.length - s.replace(/1/g, '').length;
    return '1'.repeat(cnt - 1) + '0'.repeat(s.length - cnt) + '1';
}
