/**
 * @desc see:https://leetcode.com/problems/count-robot-groups/description/
 */

/**
 * @param {number[]} position
 * @param {number[]} speed
 * @param {number} distance
 * @return {number}
 */
var countGroups = function(position, speed, distance) {
    const n = position.length;
    let result = 0;
    let minSpeed = Infinity;
    for (let i = n - 1; i >= 0; i--) {
        if ((i + 1 < n && position[i + 1] - position[i] <= distance) || speed[i] > minSpeed) {
            continue;
        }
        minSpeed = speed[i];
        result++;
    }
    return result;
};
