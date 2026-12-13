/**
 * @desc see:https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-i/description/
 */

/**
 * @param {number} eventTime
 * @param {number} k
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @return {number}
 */
function maxFreeTime(eventTime, k, startTime, endTime) {
    const n = endTime.length;
    const nums = new Array(n + 1);
    nums[0] = startTime[0];
    for(let i = 1; i < n; i++){
        nums[i] = startTime[i] - endTime[i - 1];
    }
    nums[n] = eventTime - endTime[n - 1];
    let [ans, s] = [
        0,
        0
    ];
    for(let i = 0; i <= n; i++){
        s += nums[i];
        if (i >= k) {
            ans = Math.max(ans, s);
            s -= nums[i - k];
        }
    }
    return ans;
}
