/**
 * @desc see:https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {number}
 */
function numSubmatrixSumTarget(matrix, target) {
    const m = matrix.length;
    const n = matrix[0].length;
    let ans = 0;
    for(let i = 0; i < m; ++i){
        const col = new Array(n).fill(0);
        for(let j = i; j < m; ++j){
            for(let k = 0; k < n; ++k){
                col[k] += matrix[j][k];
            }
            ans += f(col, target);
        }
    }
    return ans;
}
function f(nums, target) {
    const d = new Map();
    d.set(0, 1);
    let cnt = 0;
    let s = 0;
    for (const x of nums){
        s += x;
        if (d.has(s - target)) {
            cnt += d.get(s - target);
        }
        d.set(s, (d.get(s) || 0) + 1);
    }
    return cnt;
}
