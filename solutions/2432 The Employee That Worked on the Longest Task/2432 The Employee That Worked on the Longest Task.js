/**
 * @desc see:https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/description/
 */

/**
 * @param {number} n
 * @param {number[][]} logs
 * @return {number}
 */
function hardestWorker(n, logs) {
    let [ans, mx, last] = [
        0,
        0,
        0
    ];
    for (let [uid, t] of logs){
        t -= last;
        if (mx < t || mx == t && ans > uid) {
            ans = uid;
            mx = t;
        }
        last += t;
    }
    return ans;
}
