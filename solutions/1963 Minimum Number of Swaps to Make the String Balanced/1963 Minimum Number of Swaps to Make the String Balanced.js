/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minSwaps(s) {
    let x = 0;
    for (const c of s){
        if (c === '[') {
            ++x;
        } else if (x) {
            --x;
        }
    }
    return x + 1 >> 1;
}
