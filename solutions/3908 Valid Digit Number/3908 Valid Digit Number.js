/**
 * @desc see:https://leetcode.com/problems/valid-digit-number/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
function validDigit(n, x) {
    let hasX = false;
    while(n > 9){
        hasX = hasX || n % 10 === x;
        n = Math.floor(n / 10);
    }
    return hasX && n !== x;
}
