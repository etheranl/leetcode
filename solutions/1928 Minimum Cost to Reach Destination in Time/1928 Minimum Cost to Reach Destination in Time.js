/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/
 */

/**
 * @param {number} maxTime
 * @param {number[][]} edges
 * @param {number[]} passingFees
 * @return {number}
 */
function minCost(maxTime, edges, passingFees) {
    const [m, n] = [
        maxTime,
        passingFees.length
    ];
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n).fill(Infinity));
    f[0][0] = passingFees[0];
    for(let i = 1; i <= m; ++i){
        for (const [x, y, t] of edges){
            if (t <= i) {
                f[i][x] = Math.min(f[i][x], f[i - t][y] + passingFees[x]);
                f[i][y] = Math.min(f[i][y], f[i - t][x] + passingFees[y]);
            }
        }
    }
    let ans = Infinity;
    for(let i = 1; i <= m; ++i){
        ans = Math.min(ans, f[i][n - 1]);
    }
    return ans === Infinity ? -1 : ans;
}
