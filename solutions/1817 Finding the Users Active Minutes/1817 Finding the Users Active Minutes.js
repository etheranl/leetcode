/**
 * @desc see:https://leetcode.com/problems/finding-the-users-active-minutes/description/
 */

/**
 * @param {number[][]} logs
 * @param {number} k
 * @return {number[]}
 */
function findingUsersActiveMinutes(logs, k) {
    const d = new Map();
    for (const [i, t] of logs){
        if (!d.has(i)) {
            d.set(i, new Set());
        }
        d.get(i).add(t);
    }
    const ans = Array(k).fill(0);
    for (const [_, ts] of d){
        ++ans[ts.size - 1];
    }
    return ans;
}
