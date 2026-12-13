/**
 * @desc see:https://leetcode.com/problems/check-good-integer/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function checkGoodInteger(n) {
    let s = 0;
    for(; n; n = Math.floor(n / 10)){
        const x = n % 10;
        s += x * (x - 1);
    }
    return s >= 50;
}
