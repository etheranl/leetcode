/**
 * @desc see:https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minimumOneBitOperations(n) {
    let ans = 0;
    for(; n > 0; n >>= 1){
        ans ^= n;
    }
    return ans;
}
