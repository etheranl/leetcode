/**
 * @desc see:https://leetcode.com/problems/k-items-with-the-maximum-sum/description/
 */

/**
 * @param {number} numOnes
 * @param {number} numZeros
 * @param {number} numNegOnes
 * @param {number} k
 * @return {number}
 */
function kItemsWithMaximumSum(numOnes, numZeros, numNegOnes, k) {
    if (numOnes >= k) {
        return k;
    }
    if (numZeros >= k - numOnes) {
        return numOnes;
    }
    return numOnes - (k - numOnes - numZeros);
}
