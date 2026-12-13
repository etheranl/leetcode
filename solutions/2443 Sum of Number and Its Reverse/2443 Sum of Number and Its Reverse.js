/**
 * @desc see:https://leetcode.com/problems/sum-of-number-and-its-reverse/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
function sumOfNumberAndReverse(num) {
    for(let i = 0; i <= num; i++){
        if (i + Number([
            ...i + ''
        ].reverse().join('')) === num) {
            return true;
        }
    }
    return false;
}
