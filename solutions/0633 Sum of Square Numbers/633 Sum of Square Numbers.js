/**
 * @desc see:https://leetcode.com/problems/sum-of-square-numbers/description/
 */

/**
 * @param {number} c
 * @return {boolean}
 */
function judgeSquareSum(c) {
    let [a, b] = [
        0,
        Math.floor(Math.sqrt(c))
    ];
    while(a <= b){
        const s = a * a + b * b;
        if (s === c) {
            return true;
        }
        if (s < c) {
            ++a;
        } else {
            --b;
        }
    }
    return false;
}
