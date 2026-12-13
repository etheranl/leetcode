/**
 * @desc see:https://leetcode.com/problems/largest-3-same-digit-number-in-string/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
function largestGoodInteger(num) {
    for(let i = 9; i >= 0; i--){
        const s = String(i).repeat(3);
        if (num.includes(s)) {
            return s;
        }
    }
    return '';
}
