/**
 * @desc see:https://leetcode.com/problems/path-with-maximum-minimum-value/description/
 */

function maximumMinimumPath(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const p = Array(m * n).fill(0).map((_, i)=>i);
    const q = [];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            q.push([
                grid[i][j],
                i,
                j
            ]);
        }
    }
    q.sort((a, b)=>b[0] - a[0]);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const vis = Array(m).fill(0).map(()=>Array(n).fill(false));
    let ans = 0;
    for(let k = 0; find(0) !== find(m * n - 1); ++k){
        const [t, i, j] = q[k];
        ans = t;
        vis[i][j] = true;
        for(let d = 0; d < 4; ++d){
            const [x, y] = [
                i + dirs[d],
                j + dirs[d + 1]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && vis[x][y]) {
                p[find(i * n + j)] = find(x * n + y);
            }
        }
    }
    return ans;
}
