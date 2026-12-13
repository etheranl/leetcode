/**
 * @desc see:https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/description/
 */

/**
 * @param {string} startTime
 * @param {string} endTime
 * @return {number}
 */
function secondsBetweenTimes(startTime, endTime) {
    return f(endTime) - f(startTime);
}
function f(s) {
    return parseInt(s.slice(0, 2)) * 3600 + parseInt(s.slice(3, 5)) * 60 + parseInt(s.slice(6));
}
