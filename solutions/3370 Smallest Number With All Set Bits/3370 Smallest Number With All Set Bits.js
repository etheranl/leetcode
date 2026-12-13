/**
 * @desc see:https://leetcode.com/problems/smallest-number-with-all-set-bits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function smallestNumber(n) {
    let x = 1;
    while(x - 1 < n){
        x <<= 1;
    }
    return x - 1;
}
