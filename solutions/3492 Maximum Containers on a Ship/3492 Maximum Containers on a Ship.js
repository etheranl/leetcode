/**
 * @desc see:https://leetcode.com/problems/maximum-containers-on-a-ship/description/
 */

/**
 * @param {number} n
 * @param {number} w
 * @param {number} maxWeight
 * @return {number}
 */
function maxContainers(n, w, maxWeight) {
    return Math.min(n * n * w, maxWeight) / w | 0;
}
