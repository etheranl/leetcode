/**
 * @desc see:https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-ii/description/
 */

/**
 * @param {number[]} landStartTime
 * @param {number[]} landDuration
 * @param {number[]} waterStartTime
 * @param {number[]} waterDuration
 * @return {number}
 */
function earliestFinishTime(landStartTime, landDuration, waterStartTime, waterDuration) {
    const x = calc(landStartTime, landDuration, waterStartTime, waterDuration);
    const y = calc(waterStartTime, waterDuration, landStartTime, landDuration);
    return Math.min(x, y);
}
function calc(a1, t1, a2, t2) {
    let minEnd = Number.MAX_SAFE_INTEGER;
    for(let i = 0; i < a1.length; i++){
        minEnd = Math.min(minEnd, a1[i] + t1[i]);
    }
    let ans = Number.MAX_SAFE_INTEGER;
    for(let i = 0; i < a2.length; i++){
        ans = Math.min(ans, Math.max(minEnd, a2[i]) + t2[i]);
    }
    return ans;
}
