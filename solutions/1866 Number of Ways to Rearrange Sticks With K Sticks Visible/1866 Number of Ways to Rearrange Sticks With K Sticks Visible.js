/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function rearrangeSticks(n, k) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= k; ++j){
            f[i][j] = (f[i - 1][j - 1] + (i - 1) * f[i - 1][j]) % mod;
        }
    }
    return f[n][k];
}
