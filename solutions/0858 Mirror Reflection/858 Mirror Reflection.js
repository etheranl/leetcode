/**
 * @desc see:https://leetcode.com/problems/mirror-reflection/description/
 */

/**
 * @param {number} p
 * @param {number} q
 * @return {number}
 */
function mirrorReflection(p, q) {
    const g = gcd(p, q);
    p = Math.floor(p / g) % 2;
    q = Math.floor(q / g) % 2;
    if (p === 1 && q === 1) {
        return 1;
    }
    return p === 1 ? 0 : 2;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
