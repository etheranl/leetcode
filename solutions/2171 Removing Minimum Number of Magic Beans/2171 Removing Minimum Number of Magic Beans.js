/**
 * @desc see:https://leetcode.com/problems/removing-minimum-number-of-magic-beans/description/
 */

/**
 * @param {number[]} beans
 * @return {number}
 */
function minimumRemoval(beans) {
    beans.sort((a, b)=>a - b);
    const s = beans.reduce((a, b)=>a + b, 0);
    const n = beans.length;
    let ans = s;
    for(let i = 0; i < n; ++i){
        ans = Math.min(ans, s - beans[i] * (n - i));
    }
    return ans;
}
