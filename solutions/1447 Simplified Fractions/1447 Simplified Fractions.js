/**
 * @desc see:https://leetcode.com/problems/simplified-fractions/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
function simplifiedFractions(n) {
    const ans = [];
    for(let i = 1; i < n; ++i){
        for(let j = i + 1; j < n + 1; ++j){
            if (gcd(i, j) === 1) {
                ans.push(`${i}/${j}`);
            }
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
