/**
 * @desc see:https://leetcode.com/problems/check-if-point-is-reachable/description/
 */

/**
 * @param {number} targetX
 * @param {number} targetY
 * @return {boolean}
 */
function isReachable(targetX, targetY) {
    const x = gcd(targetX, targetY);
    return (x & x - 1) === 0;
}
function gcd(a, b) {
    return b == 0 ? a : gcd(b, a % b);
}
