/**
 * @desc see:https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function minChanges(n, k) {
    return (n & k) !== k ? -1 : bitCount(n ^ k);
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
