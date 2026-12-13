/**
 * @desc see:https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/description/
 */

/**
 * @param {number[]} technique1
 * @param {number[]} technique2
 * @param {number} k
 * @return {number}
 */
function maxPoints(technique1, technique2, k) {
    const n = technique1.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>technique1[j] - technique2[j] - (technique1[i] - technique2[i]));
    let ans = technique2.reduce((sum, x)=>sum + x, 0);
    for(let i = 0; i < k; i++){
        const index = idx[i];
        ans -= technique2[index];
        ans += technique1[index];
    }
    for(let i = k; i < n; i++){
        const index = idx[i];
        if (technique1[index] >= technique2[index]) {
            ans -= technique2[index];
            ans += technique1[index];
        }
    }
    return ans;
}
