/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minCost(n) {
    return n * (n - 1) >> 1;
}
