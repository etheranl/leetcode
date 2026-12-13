/**
 * @desc see:https://leetcode.com/problems/number-of-common-factors/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function commonFactors(a, b) {
    const g = gcd(a, b);
    let ans = 0;
    for(let x = 1; x <= g; ++x){
        if (g % x === 0) {
            ++ans;
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
