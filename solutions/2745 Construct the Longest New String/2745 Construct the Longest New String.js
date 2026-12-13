/**
 * @desc see:https://leetcode.com/problems/construct-the-longest-new-string/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
function longestString(x, y, z) {
    if (x < y) {
        return (x * 2 + z + 1) * 2;
    }
    if (x > y) {
        return (y * 2 + z + 1) * 2;
    }
    return (x + y + z) * 2;
}
