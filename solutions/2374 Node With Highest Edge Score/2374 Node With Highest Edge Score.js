/**
 * @desc see:https://leetcode.com/problems/node-with-highest-edge-score/description/
 */

/**
 * @param {number[]} edges
 * @return {number}
 */
function edgeScore(edges) {
    const n = edges.length;
    const cnt = Array(n).fill(0);
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const j = edges[i];
        cnt[j] += i;
        if (cnt[ans] < cnt[j] || cnt[ans] === cnt[j] && j < ans) {
            ans = j;
        }
    }
    return ans;
}
