/**
 * @desc see:https://leetcode.com/problems/maximum-walls-destroyed-by-robots/description/
 */

/**
 * @param {number[]} robots
 * @param {number[]} distance
 * @param {number[]} walls
 * @return {number}
 */
function maxWalls(robots, distance, walls) {
    const n = robots.length;
    const arr = robots.map((r, i)=>[
            r,
            distance[i]
        ]);
    _sortBy(arr, (p)=>p[0]).forEach((p, i)=>arr[i] = p);
    walls.sort((a, b)=>a - b);
    const f = Array.from({
        length: n
    }, ()=>Array(2).fill(-1));
    function dfs(i, j) {
        if (i < 0) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let left = arr[i][0] - arr[i][1];
        if (i > 0) left = Math.max(left, arr[i - 1][0] + 1);
        let l = _sortedIndex(walls, left);
        let r = _sortedIndex(walls, arr[i][0] + 1);
        let ans = dfs(i - 1, 0) + (r - l);
        let right = arr[i][0] + arr[i][1];
        if (i + 1 < n) {
            if (j === 0) {
                right = Math.min(right, arr[i + 1][0] - arr[i + 1][1] - 1);
            } else {
                right = Math.min(right, arr[i + 1][0] - 1);
            }
        }
        l = _sortedIndex(walls, arr[i][0]);
        r = _sortedIndex(walls, right + 1);
        ans = Math.max(ans, dfs(i - 1, 1) + (r - l));
        f[i][j] = ans;
        return ans;
    }
    return dfs(n - 1, 1);
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
function _sortBy(a, fn) { return a.slice().sort((x, y) => { const vx = fn ? fn(x) : x, vy = fn ? fn(y) : y; return vx < vy ? -1 : vx > vy ? 1 : 0; }); }
