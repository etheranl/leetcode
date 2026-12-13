/**
 * @desc see:https://leetcode.com/problems/row-with-maximum-ones/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[]}
 */
function rowAndMaximumOnes(mat) {
    const ans = [
        0,
        0
    ];
    for(let i = 0; i < mat.length; i++){
        const cnt = mat[i].reduce((sum, num)=>sum + num, 0);
        if (ans[1] < cnt) {
            ans[0] = i;
            ans[1] = cnt;
        }
    }
    return ans;
}
