/**
 * @desc see:https://leetcode.com/problems/binary-number-with-alternating-bits/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function hasAlternatingBits(n) {
    let prev = -1;
    while(n !== 0){
        const curr = n & 1;
        if (prev === curr) {
            return false;
        }
        prev = curr;
        n >>= 1;
    }
    return true;
}
