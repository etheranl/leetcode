/**
 * @desc see:https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
function countOdds(low, high) {
    return (high + 1 >> 1) - (low >> 1);
}
