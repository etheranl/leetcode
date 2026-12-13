/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/description/
 */

/**
 * @param {string} s
 * @param {number} encCost
 * @param {number} flatCost
 * @return {number}
 */
function minCost(s, encCost, flatCost) {
    const n = s.length;
    const pre = new Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        pre[i] = pre[i - 1] + Number(s[i - 1]);
    }
    const dfs = (l, r)=>{
        const x = pre[r] - pre[l];
        let res = x ? (r - l) * x * encCost : flatCost;
        if ((r - l) % 2 === 0) {
            const m = l + r >> 1;
            res = Math.min(res, dfs(l, m) + dfs(m, r));
        }
        return res;
    };
    return dfs(0, n);
}
