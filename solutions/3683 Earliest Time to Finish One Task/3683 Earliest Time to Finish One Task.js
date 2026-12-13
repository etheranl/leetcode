/**
 * @desc see:https://leetcode.com/problems/earliest-time-to-finish-one-task/description/
 */

/**
 * @param {number[][]} tasks
 * @return {number}
 */
function earliestTime(tasks) {
    return Math.min(...tasks.map((task)=>task[0] + task[1]));
}
