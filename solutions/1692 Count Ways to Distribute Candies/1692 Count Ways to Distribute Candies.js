/**
 * @desc see:https://leetcode.com/problems/count-ways-to-distribute-candies/description/
 */

function waysToDistribute(n, k) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= k; ++j){
            f[i][j] = (f[i - 1][j] * j + f[i - 1][j - 1]) % mod;
        }
    }
    return f[n][k];
}
