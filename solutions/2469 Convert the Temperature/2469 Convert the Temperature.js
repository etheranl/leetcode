/**
 * @desc see:https://leetcode.com/problems/convert-the-temperature/description/
 */

/**
 * @param {number} celsius
 * @return {number[]}
 */
function convertTemperature(celsius) {
    return [
        celsius + 273.15,
        celsius * 1.8 + 32
    ];
}
