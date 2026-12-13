/**
 * @desc see:https://leetcode.com/problems/minimize-the-total-price-of-the-trips/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @param {number[][]} trips
 * @return {number}
 */
function minimumTotalPrice(n, edges, price, trips) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const cnt = new Array(n).fill(0);
    const dfs = (i, fa, k)=>{
        ++cnt[i];
        if (i === k) {
            return true;
        }
        let ok = false;
        for (const j of g[i]){
            if (j !== fa) {
                ok = dfs(j, i, k);
                if (ok) {
                    break;
                }
            }
        }
        if (!ok) {
            --cnt[i];
        }
        return ok;
    };
    for (const [start, end] of trips){
        dfs(start, -1, end);
    }
    const dfs2 = (i, fa)=>{
        let a = price[i] * cnt[i];
        let b = a >> 1;
        for (const j of g[i]){
            if (j !== fa) {
                const [x, y] = dfs2(j, i);
                a += Math.min(x, y);
                b += x;
            }
        }
        return [
            a,
            b
        ];
    };
    const [a, b] = dfs2(0, -1);
    return Math.min(a, b);
}
