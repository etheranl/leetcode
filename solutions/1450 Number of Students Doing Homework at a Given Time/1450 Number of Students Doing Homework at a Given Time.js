/**
 * @desc see:https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/
 */

/**
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @param {number} queryTime
 * @return {number}
 */
function busyStudent(startTime, endTime, queryTime) {
    const n = startTime.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        if (startTime[i] <= queryTime && queryTime <= endTime[i]) {
            ans++;
        }
    }
    return ans;
}
