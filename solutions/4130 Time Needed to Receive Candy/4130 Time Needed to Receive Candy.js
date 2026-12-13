/**
 * @desc see:https://leetcode.com/problems/time-needed-to-receive-candy/description/
 */

/**
 * @param {number} numAdults
 * @param {number} numChildren
 * @return {number}
 */
function candyDistribution(numAdults, numChildren) {
    return 5 * Math.min(Math.floor((numChildren + 8) / 8), Math.floor((numAdults + numChildren + 12) / 12)) - 5;
}
