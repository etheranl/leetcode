/**
 * @desc see:https://leetcode.com/problems/path-existence-queries-in-a-graph-i/description/
 */

/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function pathExistenceQueries(n, nums, maxDiff, queries) {
    const g = Array(n).fill(0);
    let cnt = 0;
    for(let i = 1; i < n; ++i){
        if (nums[i] - nums[i - 1] > maxDiff) {
            ++cnt;
        }
        g[i] = cnt;
    }
    return queries.map(([u, v])=>g[u] === g[v]);
}
