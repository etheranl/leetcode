/**
 * @desc see:https://leetcode.com/problems/stone-game-viii/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
function stoneGameVIII(stones) {
    const n = stones.length;
    const f = Array(n).fill(-1);
    for(let i = 1; i < n; ++i){
        stones[i] += stones[i - 1];
    }
    const dfs = (i)=>{
        if (i >= n - 1) {
            return stones[i];
        }
        if (f[i] === -1) {
            f[i] = Math.max(dfs(i + 1), stones[i] - dfs(i + 1));
        }
        return f[i];
    };
    return dfs(1);
}
