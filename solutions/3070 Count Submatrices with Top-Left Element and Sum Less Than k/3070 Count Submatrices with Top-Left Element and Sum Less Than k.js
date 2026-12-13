/**
 * @desc see:https://leetcode.com/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
function countSubmatrices(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const s = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    let ans = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            s[i][j] = s[i - 1][j] + s[i][j - 1] - s[i - 1][j - 1] + grid[i - 1][j - 1];
            if (s[i][j] <= k) {
                ++ans;
            }
        }
    }
    return ans;
}
