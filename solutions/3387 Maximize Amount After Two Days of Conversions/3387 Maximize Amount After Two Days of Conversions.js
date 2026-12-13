/**
 * @desc see:https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/
 */

class Pair {
    key;
    value;
    constructor(key, value){
        this.key = key;
        this.value = value;
    }
}
/**
 * @param {string} initialCurrency
 * @param {string[][]} pairs1
 * @param {number[]} rates1
 * @param {string[][]} pairs2
 * @param {number[]} rates2
 * @return {number}
 */
function maxAmount(initialCurrency, pairs1, rates1, pairs2, rates2) {
    const d1 = build(pairs1, rates1, initialCurrency);
    const d2 = build(pairs2, rates2, initialCurrency);
    let ans = 0;
    for (const [currency, rate] of Object.entries(d2)){
        if (currency in d1) {
            ans = Math.max(ans, d1[currency] / rate);
        }
    }
    return ans;
}
function build(pairs, rates, init) {
    const g = {};
    const d = {};
    for(let i = 0; i < pairs.length; ++i){
        const a = pairs[i][0];
        const b = pairs[i][1];
        const r = rates[i];
        if (!g[a]) g[a] = [];
        if (!g[b]) g[b] = [];
        g[a].push(new Pair(b, r));
        g[b].push(new Pair(a, 1 / r));
    }
    dfs(g, d, init, 1.0);
    return d;
}
function dfs(g, d, a, v) {
    if (a in d) {
        return;
    }
    d[a] = v;
    for (const pair of g[a] || []){
        const b = pair.key;
        const r = pair.value;
        if (!(b in d)) {
            dfs(g, d, b, v * r);
        }
    }
}
