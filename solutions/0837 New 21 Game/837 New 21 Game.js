/**
 * @desc see:https://leetcode.com/problems/new-21-game/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number} maxPts
 * @return {number}
 */
function new21Game(n, k, maxPts) {
    const f = Array(k).fill(0);
    const dfs = (i)=>{
        if (i >= k) {
            return i <= n ? 1 : 0;
        }
        if (i === k - 1) {
            return Math.min(n - k + 1, maxPts) / maxPts;
        }
        if (f[i] !== 0) {
            return f[i];
        }
        return f[i] = dfs(i + 1) + (dfs(i + 1) - dfs(i + maxPts + 1)) / maxPts;
    };
    return dfs(0);
}
