/**
 * @desc see:https://leetcode.com/problems/minimize-maximum-component-cost/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
function minCost(n, edges, k) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    if (k === n) {
        return 0;
    }
    edges.sort((a, b)=>a[2] - b[2]);
    let cnt = n;
    for (const [u, v, w] of edges){
        const pu = find(u), pv = find(v);
        if (pu !== pv) {
            p[pu] = pv;
            if (--cnt <= k) {
                return w;
            }
        }
    }
    return 0;
}
