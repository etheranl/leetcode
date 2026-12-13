/**
 * @desc see:https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/description/
 */

/**
 * @param {string} n
 * @return {number}
 */
function minPartitions(n) {
    return Math.max(...n.split('').map(Number));
}
