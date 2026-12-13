/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/description/
 */

/**
 * @param {number} period
 * @param {number[]} lights
 * @param {number[]} arrivalTime
 * @return {number}
 */
function minPenalty(period, lights, arrivalTime) {
    const mx = Math.max(...lights);
    let ans = 0;
    for (const x of arrivalTime){
        const r = x % period;
        if (r >= mx) {
            ans = Math.max(ans, period - r);
        }
    }
    return ans;
}
