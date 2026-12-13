/**
 * @desc see:https://leetcode.com/problems/k-th-symbol-in-grammar/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function kthGrammar(n, k) {
    if (n == 1) {
        return 0;
    }
    if (k <= 1 << n - 2) {
        return kthGrammar(n - 1, k);
    }
    return kthGrammar(n - 1, k - (1 << n - 2)) ^ 1;
}
