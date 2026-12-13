/**
 * @desc see:https://leetcode.com/problems/stone-game/description/
 */

/**
 * @param {number[]} piles
 * @return {boolean}
 */
function stoneGame(piles) {
    const n = piles.length;
    const f = new Array(n).fill(0).map(()=>new Array(n).fill(0));
    const dfs = (i, j)=>{
        if (i > j) {
            return 0;
        }
        if (f[i][j] === 0) {
            f[i][j] = Math.max(piles[i] - dfs(i + 1, j), piles[j] - dfs(i, j - 1));
        }
        return f[i][j];
    };
    return dfs(0, n - 1) > 0;
}
