/**
 * @desc see:https://leetcode.com/problems/frog-position-after-t-seconds/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} t
 * @param {number} target
 * @return {number}
 */
function frogPosition(n, edges, t, target) {
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    const q = [
        [
            1,
            1
        ]
    ];
    const vis = Array.from({
        length: n + 1
    }, ()=>false);
    vis[1] = true;
    for(; q.length > 0 && t >= 0; --t){
        for(let k = q.length; k > 0; --k){
            const [u, p] = q.shift();
            const cnt = g[u].length - (u === 1 ? 0 : 1);
            if (u === target) {
                return cnt * t === 0 ? p : 0;
            }
            for (const v of g[u]){
                if (!vis[v]) {
                    vis[v] = true;
                    q.push([
                        v,
                        p / cnt
                    ]);
                }
            }
        }
    }
    return 0;
}
