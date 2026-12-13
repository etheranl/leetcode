/**
 * @desc see:https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number}
 */
function kthSmallest(mat, k) {
    let pre = [
        0
    ];
    for (const cur of mat){
        const next = [];
        for (const a of pre){
            for (const b of cur){
                next.push(a + b);
            }
        }
        pre = next.sort((a, b)=>a - b).slice(0, k);
    }
    return pre[k - 1];
}
