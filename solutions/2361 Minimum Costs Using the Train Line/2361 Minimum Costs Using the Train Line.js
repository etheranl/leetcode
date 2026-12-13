/**
 * @desc see:https://leetcode.com/problems/minimum-costs-using-the-train-line/description/
 */

function minimumCosts(regular, express, expressCost) {
    const n = regular.length;
    const f = new Array(n + 1).fill(0);
    const g = new Array(n + 1).fill(0);
    g[0] = 1 << 30;
    const cost = new Array(n).fill(0);
    for(let i = 1; i <= n; ++i){
        const [a, b] = [
            regular[i - 1],
            express[i - 1]
        ];
        f[i] = Math.min(f[i - 1] + a, g[i - 1] + a);
        g[i] = Math.min(f[i - 1] + expressCost + b, g[i - 1] + b);
        cost[i - 1] = Math.min(f[i], g[i]);
    }
    return cost;
}
