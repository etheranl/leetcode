/**
 * @desc see:https://leetcode.com/problems/find-the-n-th-value-after-k-seconds/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function valueAfterKSeconds(n, k) {
    const a = Array(n).fill(1);
    const mod = 10 ** 9 + 7;
    while(k--){
        for(let i = 1; i < n; ++i){
            a[i] = (a[i] + a[i - 1]) % mod;
        }
    }
    return a[n - 1];
}
