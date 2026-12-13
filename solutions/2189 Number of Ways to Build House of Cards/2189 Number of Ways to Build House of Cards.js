/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/
 */

function houseOfCards(n) {
    const f = Array(n + 1).fill(0).map(()=>Array(Math.floor(n / 3) + 1).fill(-1));
    const dfs = (n, k)=>{
        const x = k * 3 + 2;
        if (x > n) {
            return 0;
        }
        if (x === n) {
            return 1;
        }
        if (f[n][k] === -1) {
            f[n][k] = dfs(n - x, k + 1) + dfs(n, k + 1);
        }
        return f[n][k];
    };
    return dfs(n, 0);
}
