/**
 * @desc see:https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/description/
 */

/**
 * @param {number[][]} fruits
 * @param {number} startPos
 * @param {number} k
 * @return {number}
 */
function maxTotalFruits(fruits, startPos, k) {
    let ans = 0;
    let s = 0;
    for(let i = 0, j = 0; j < fruits.length; ++j){
        const [pj, fj] = fruits[j];
        s += fj;
        while(i <= j && pj - fruits[i][0] + Math.min(Math.abs(startPos - fruits[i][0]), Math.abs(startPos - pj)) > k){
            s -= fruits[i++][1];
        }
        ans = Math.max(ans, s);
    }
    return ans;
}
