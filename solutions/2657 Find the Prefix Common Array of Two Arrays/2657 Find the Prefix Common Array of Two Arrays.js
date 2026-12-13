/**
 * @desc see:https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/description/
 */

/**
 * @param {number[]} A
 * @param {number[]} B
 * @return {number[]}
 */
function findThePrefixCommonArray(A, B) {
    const n = A.length;
    const cnt1 = Array(n + 1).fill(0);
    const cnt2 = Array(n + 1).fill(0);
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        ++cnt1[A[i]];
        ++cnt2[B[i]];
        for(let j = 1; j <= n; ++j){
            ans[i] += Math.min(cnt1[j], cnt2[j]);
        }
    }
    return ans;
}
