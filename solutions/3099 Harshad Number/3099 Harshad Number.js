/**
 * @desc see:https://leetcode.com/problems/harshad-number/description/
 */

/**
 * @param {number} x
 * @return {number}
 */
function sumOfTheDigitsOfHarshadNumber(x) {
    let s = 0;
    for(let y = x; y; y = Math.floor(y / 10)){
        s += y % 10;
    }
    return x % s === 0 ? s : -1;
}
