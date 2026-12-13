/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/
 */

/**
 * @param {number} n
 * @param {number} s
 * @param {number} m
 * @return {number}
 */
function maximumValue(n, s, m) {
    if (n === 1) {
        return s;
    }
    return s + Math.floor(n / 2) * (m - 1) + 1;
}
