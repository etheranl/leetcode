/**
 * @desc see:https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function numberOfCuts(n) {
    return n > 1 && n & 1 ? n : n >> 1;
}
