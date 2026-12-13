/**
 * @desc see:https://leetcode.com/problems/shortest-path-with-alternating-colors/description/
 */

/**
 * @param {number} n
 * @param {number[][]} redEdges
 * @param {number[][]} blueEdges
 * @return {number[]}
 */
function shortestAlternatingPaths(n, redEdges, blueEdges) {
    const g = [
        {},
        {}
    ];
    const ans = Array(n).fill(-1);
    const vis = Array.from({
        length: n
    }, ()=>Array.from({
            length: 2
        }, ()=>false));
    let q = [
        [
            0,
            0
        ],
        [
            0,
            1
        ]
    ];
    vis[0][0] = vis[0][1] = true;
    let d = 0;
    for (const [i, j] of redEdges){
        (g[0][i] ??= []).push(j);
    }
    for (const [i, j] of blueEdges){
        (g[1][i] ??= []).push(j);
    }
    while(q.length){
        const qNext = [];
        for (let [i, color] of q){
            if (ans[i] === -1) {
                ans[i] = d;
            }
            color ^= 1;
            for (const j of g[color][i] ?? []){
                if (!vis[j][color]) {
                    vis[j][color] = true;
                    qNext.push([
                        j,
                        color
                    ]);
                }
            }
        }
        q = qNext;
        d++;
    }
    return ans;
}
