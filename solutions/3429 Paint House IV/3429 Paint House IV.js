/**
 * @desc see:https://leetcode.com/problems/paint-house-iv/description/
 */

/**
 * @param {number} n
 * @param {number[][]} cost
 * @return {number}
 */
var minCost = function(n, cost) {
    const l = cost[0].length;
    let dp = Array.from({ length: l }, () => new Array(l).fill(0));
    const half = n >> 1;
    for (let k = 0; k < half; k++) {
        const newDp = Array.from({ length: l }, () => new Array(l).fill(Infinity));
        const ck1 = cost[k];
        const ck2 = cost[n - 1 - k];
        for (let i = 0; i < l; i++) {
            for (let j = 0; j < l; j++) {
                if (i === j) continue;
                const base = dp[i][j];
                for (let ni = 0; ni < l; ni++) {
                    if (ni === i) continue;
                    const c1 = base + ck1[ni];
                    for (let nj = 0; nj < l; nj++) {
                        if (nj === j || ni === nj) continue;
                        const val = c1 + ck2[nj];
                        if (val < newDp[ni][nj]) newDp[ni][nj] = val;
                    }
                }
            }
        }
        dp = newDp;
    }
    let ans = Infinity;
    for (let i = 0; i < l; i++) {
        for (let j = 0; j < l; j++) {
            if (i !== j && dp[i][j] < ans) ans = dp[i][j];
        }
    }
    return ans;
};
