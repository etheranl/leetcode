/**
 * @desc see:https://leetcode.com/problems/calculate-delayed-arrival-time/description/
 */

/**
 * @param {number} arrivalTime
 * @param {number} delayedTime
 * @return {number}
 */
function findDelayedArrivalTime(arrivalTime, delayedTime) {
    return (arrivalTime + delayedTime) % 24;
}
