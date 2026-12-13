/**
 * @desc see:https://leetcode.com/problems/airplane-seat-assignment-probability/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function nthPersonGetsNthSeat(n) {
    return n === 1 ? 1 : 0.5;
}
