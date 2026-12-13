/**
 * @desc see:https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
function shortestDistanceAfterQueries(n, queries) {
    const nxt = Array.from({
        length: n - 1
    }, (_, i)=>i + 1);
    const ans = [];
    let cnt = n - 1;
    for (const [u, v] of queries){
        if (nxt[u] && nxt[u] < v) {
            let i = nxt[u];
            while(i < v){
                --cnt;
                [nxt[i], i] = [
                    0,
                    nxt[i]
                ];
            }
            nxt[u] = v;
        }
        ans.push(cnt);
    }
    return ans;
}
