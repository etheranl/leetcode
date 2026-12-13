/**
 * @desc see:https://leetcode.com/problems/even-number-of-knight-moves/description/
 */

/**
 * @param {number[]} start
 * @param {number[]} target
 * @return {boolean}
 */
function canReach(start, target) {
    return (start[0] + start[1]) % 2 === (target[0] + target[1]) % 2;
}
