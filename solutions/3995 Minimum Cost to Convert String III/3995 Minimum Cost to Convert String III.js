/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/
 */

/**
 * @param {string} source
 * @param {string} target
 * @param {string[][]} rules
 * @param {number[]} costs
 * @return {number}
 */
var minCost = function(source, target, rules, costs) {
    const n = source.length;
    const INF = 1e9;
    const byFirst = Array.from({ length: 26 }, () => []);
    for (let j = 0; j < rules.length; j++) {
        const p = rules[j][0];
        const r = rules[j][1];
        let c = costs[j];
        for (let k = 0; k < p.length; k++) {
            if (p.charCodeAt(k) === 42) c++;
        }
        byFirst[r.charCodeAt(0) - 97].push([p, r, c]);
    }

    const dp = new Int32Array(n + 1);
    dp.fill(INF);
    dp[0] = 0;
    for (let i = 0; i < n; i++) {
        const cur = dp[i];
        if (cur === INF) continue;
        if (source.charCodeAt(i) === target.charCodeAt(i) && cur < dp[i + 1]) {
            dp[i + 1] = cur;
        }
        const bucket = byFirst[target.charCodeAt(i) - 97];
        for (let b = 0; b < bucket.length; b++) {
            const rule = bucket[b];
            const p = rule[0];
            const r = rule[1];
            const len = p.length;
            if (i + len > n) continue;
            const nextCost = cur + rule[2];
            if (nextCost >= dp[i + len]) continue;
            let ok = true;
            for (let k = 0; k < len; k++) {
                if (r.charCodeAt(k) !== target.charCodeAt(i + k)) {
                    ok = false;
                    break;
                }
                const pc = p.charCodeAt(k);
                if (pc !== 42 && pc !== source.charCodeAt(i + k)) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                dp[i + len] = nextCost;
            }
        }
    }
    return dp[n] === INF ? -1 : dp[n];
};
