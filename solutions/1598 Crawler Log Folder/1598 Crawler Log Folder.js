/**
 * @desc see:https://leetcode.com/problems/crawler-log-folder/description/
 */

/**
 * @param {string[]} logs
 * @return {number}
 */
function minOperations(logs) {
    let ans = 0;
    for (const x of logs) {
        if (x === '../') {
            ans && ans--;
        } else if (x !== './') {
            ans++;
        }
    }
    return ans;
}
