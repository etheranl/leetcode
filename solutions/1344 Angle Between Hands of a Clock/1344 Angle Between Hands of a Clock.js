/**
 * @desc see:https://leetcode.com/problems/angle-between-hands-of-a-clock/description/
 */

/**
 * @param {number} hour
 * @param {number} minutes
 * @return {number}
 */
function angleClock(hour, minutes) {
    const h = 30 * hour + 0.5 * minutes;
    const m = 6 * minutes;
    const diff = Math.abs(h - m);
    return Math.min(diff, 360 - diff);
}
