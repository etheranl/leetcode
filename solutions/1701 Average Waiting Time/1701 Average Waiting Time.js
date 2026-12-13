/**
 * @desc see:https://leetcode.com/problems/average-waiting-time/description/
 */

/**
 * @param {number[][]} customers
 * @return {number}
 */
function averageWaitingTime(customers) {
    let [tot, t] = [0, 0];
    for (const [a, b] of customers) {
        t = Math.max(t, a) + b;
        tot += t - a;
    }
    return tot / customers.length;
}
