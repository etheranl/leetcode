/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function findSmallestSetOfVertices(n, edges) {
    const cnt = new Array(n).fill(0);
    for (const [_, t] of edges){
        cnt[t]++;
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        if (cnt[i] === 0) {
            ans.push(i);
        }
    }
    return ans;
}
