/**
 * @desc see:https://leetcode.com/problems/the-kth-factor-of-n/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function kthFactor(n, k) {
    for(let i = 1; i <= n; ++i){
        if (n % i === 0 && --k === 0) {
            return i;
        }
    }
    return -1;
}
