/**
 * @desc see:https://leetcode.com/problems/rotate-string/description/
 */

/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
function rotateString(s, goal) {
    return s.length === goal.length && (goal + goal).includes(s);
}
