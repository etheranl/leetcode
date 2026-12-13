/**
 * @desc see:https://leetcode.com/problems/find-minimum-log-transportation-cost/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function minCuttingCost(n, m, k) {
    const x = Math.max(n, m);
    return x <= k ? 0 : k * (x - k);
}
