/**
 * @desc see:https://leetcode.com/problems/sum-of-matrix-after-queries/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number}
 */
function matrixSumQueries(n, queries) {
    const row = new Set();
    const col = new Set();
    let ans = 0;
    queries.reverse();
    for (const [t, i, v] of queries){
        if (t === 0) {
            if (!row.has(i)) {
                ans += v * (n - col.size);
                row.add(i);
            }
        } else {
            if (!col.has(i)) {
                ans += v * (n - row.size);
                col.add(i);
            }
        }
    }
    return ans;
}
