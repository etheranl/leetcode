/**
 * @desc see:https://leetcode.com/problems/selling-pieces-of-wood/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} prices
 * @return {number}
 */
function sellingWood(m, n, prices) {
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(-1));
    const d = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    for (const [h, w, p] of prices){
        d[h][w] = p;
    }
    const dfs = (h, w)=>{
        if (f[h][w] !== -1) {
            return f[h][w];
        }
        let ans = d[h][w];
        for(let i = 1; i <= Math.floor(h / 2); i++){
            ans = Math.max(ans, dfs(i, w) + dfs(h - i, w));
        }
        for(let i = 1; i <= Math.floor(w / 2); i++){
            ans = Math.max(ans, dfs(h, i) + dfs(h, w - i));
        }
        return f[h][w] = ans;
    };
    return dfs(m, n);
}
