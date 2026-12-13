/**
 * @desc see:https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function getNoZeroIntegers(n) {
    for(let a = 1;; ++a){
        const b = n - a;
        if (!`${a}${b}`.includes('0')) {
            return [
                a,
                b
            ];
        }
    }
}
