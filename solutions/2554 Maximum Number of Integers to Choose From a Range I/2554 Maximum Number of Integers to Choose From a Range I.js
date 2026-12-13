/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/description/
 */

/**
 * @param {number[]} banned
 * @param {number} n
 * @param {number} maxSum
 * @return {number}
 */
function maxCount(banned, n, maxSum) {
    const set = new Set(banned);
    let sum = 0;
    let ans = 0;
    for(let i = 1; i <= n; i++){
        if (i + sum > maxSum) {
            break;
        }
        if (set.has(i)) {
            continue;
        }
        sum += i;
        ans++;
    }
    return ans;
}
