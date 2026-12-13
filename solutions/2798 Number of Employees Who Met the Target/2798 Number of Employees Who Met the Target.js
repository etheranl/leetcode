/**
 * @desc see:https://leetcode.com/problems/number-of-employees-who-met-the-target/description/
 */

/**
 * @param {number[]} hours
 * @param {number} target
 * @return {number}
 */
function numberOfEmployeesWhoMetTarget(hours, target) {
    return hours.filter((x)=>x >= target).length;
}
