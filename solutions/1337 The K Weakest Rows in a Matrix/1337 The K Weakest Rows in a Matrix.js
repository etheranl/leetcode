/**
 * @desc see:https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[]}
 */
function kWeakestRows(mat, k) {
    let n = mat.length;
    let sumMap = mat.map((d, i)=>[
            d.reduce((a, c)=>a + c, 0),
            i
        ]);
    let ans = [];
    for(let i = 0; i < k; i++){
        for(let j = i; j < n; j++){
            if (sumMap[j][0] < sumMap[i][0] || sumMap[j][0] == sumMap[i][0] && sumMap[i][1] > sumMap[j][1]) {
                [sumMap[i], sumMap[j]] = [
                    sumMap[j],
                    sumMap[i]
                ];
            }
        }
        ans.push(sumMap[i][1]);
    }
    return ans;
}
