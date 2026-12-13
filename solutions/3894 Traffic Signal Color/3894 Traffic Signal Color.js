/**
 * @desc see:https://leetcode.com/problems/traffic-signal-color/description/
 */

/**
 * @param {number} timer
 * @return {string}
 */
function trafficSignal(timer) {
    if (timer === 0) {
        return 'Green';
    }
    if (timer === 30) {
        return 'Orange';
    }
    if (timer > 30 && timer <= 90) {
        return 'Red';
    }
    return 'Invalid';
}
