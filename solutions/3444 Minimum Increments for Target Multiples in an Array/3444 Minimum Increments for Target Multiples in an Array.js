/**
 * @desc see:https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumIncrements = function(nums, target) {
    const gcd = (a, b) => {
        while (b !== 0n) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    const m = target.length;
    const total = 1 << m;
    const LIMIT = 1000000000n;
    const lcms = new Int32Array(total);
    for (let mask = 1; mask < total; mask++) {
        let l = 1n;
        for (let i = 0; i < m; i++) {
            if (mask & (1 << i)) {
                const ti = BigInt(target[i]);
                l = (l / gcd(l, ti)) * ti;
                if (l > LIMIT) {
                    l = 0n;
                    break;
                }
            }
        }
        lcms[mask] = Number(l);
    }

    const INF = 1e15;
    const dp = new Array(total).fill(INF);
    dp[0] = 0;
    const full = total - 1;
    for (const x of nums) {
        for (let mask = full; mask >= 0; mask--) {
            const base = dp[mask];
            if (base === INF) continue;
            const rem = full ^ mask;
            for (let sub = rem; sub > 0; sub = (sub - 1) & rem) {
                const l = lcms[sub];
                if (l === 0) continue;
                const r = x % l;
                const cand = base + (r === 0 ? 0 : l - r);
                if (cand < dp[mask | sub]) {
                    dp[mask | sub] = cand;
                }
            }
        }
    }
    return dp[full];
};
