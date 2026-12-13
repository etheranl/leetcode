/**
 * @desc see:https://leetcode.com/problems/find-missing-observations/description/
 */

/**
 * @param {number[]} rolls
 * @param {number} mean
 * @param {number} n
 * @return {number[]}
 */
function missingRolls(rolls, mean, n) {
    const m = rolls.length;
    const s = (n + m) * mean - rolls.reduce((a, b)=>a + b, 0);
    if (s > n * 6 || s < n) {
        return [];
    }
    const ans = Array(n).fill(s / n | 0);
    for(let i = 0; i < s % n; ++i){
        ans[i]++;
    }
    return ans;
}
