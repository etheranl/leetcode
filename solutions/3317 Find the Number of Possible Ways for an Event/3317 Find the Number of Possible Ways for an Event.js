/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
function numberOfWays(n, x, y) {
    const mod = BigInt(10 ** 9 + 7);
    const f = Array.from({
        length: n + 1
    }, ()=>Array(x + 1).fill(0n));
    f[0][0] = 1n;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= x; ++j){
            f[i][j] = (f[i - 1][j] * BigInt(j) + f[i - 1][j - 1] * BigInt(x - (j - 1))) % mod;
        }
    }
    let [ans, p] = [
        0n,
        1n
    ];
    for(let j = 1; j <= x; ++j){
        p = p * BigInt(y) % mod;
        ans = (ans + f[n][j] * p) % mod;
    }
    return Number(ans);
}
