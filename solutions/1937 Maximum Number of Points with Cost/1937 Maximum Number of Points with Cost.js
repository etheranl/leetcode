/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-points-with-cost/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function maxPoints(points) {
    const n = points[0].length;
    const f = new Array(n).fill(0);
    for (const p of points){
        const g = new Array(n).fill(0);
        let lmx = -Infinity;
        let rmx = -Infinity;
        for(let j = 0; j < n; ++j){
            lmx = Math.max(lmx, f[j] + j);
            g[j] = Math.max(g[j], p[j] + lmx - j);
        }
        for(let j = n - 1; ~j; --j){
            rmx = Math.max(rmx, f[j] - j);
            g[j] = Math.max(g[j], p[j] + rmx + j);
        }
        f.splice(0, n, ...g);
    }
    return Math.max(...f);
}
