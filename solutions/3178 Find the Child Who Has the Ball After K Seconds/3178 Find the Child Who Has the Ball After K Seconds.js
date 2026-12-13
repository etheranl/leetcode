/**
 * @desc see:https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function numberOfChild(n, k) {
    const mod = k % (n - 1);
    k = k / (n - 1) | 0;
    return k % 2 ? n - mod - 1 : mod;
}
