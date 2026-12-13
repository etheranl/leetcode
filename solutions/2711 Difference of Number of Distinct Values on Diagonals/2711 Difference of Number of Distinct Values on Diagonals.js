/**
 * @desc see:https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
function differenceOfDistinctValues(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const ans = Array(m).fill(0).map(()=>Array(n).fill(0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            let [x, y] = [
                i,
                j
            ];
            const s = new Set();
            while(x && y){
                s.add(grid[--x][--y]);
            }
            const tl = s.size;
            [x, y] = [
                i,
                j
            ];
            s.clear();
            while(x + 1 < m && y + 1 < n){
                s.add(grid[++x][++y]);
            }
            const br = s.size;
            ans[i][j] = Math.abs(tl - br);
        }
    }
    return ans;
}
