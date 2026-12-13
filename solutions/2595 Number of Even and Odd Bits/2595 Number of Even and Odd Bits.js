/**
 * @desc see:https://leetcode.com/problems/number-of-even-and-odd-bits/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function evenOddBit(n) {
    const ans = Array(2).fill(0);
    for(let i = 0; n > 0; n >>= 1, i ^= 1){
        ans[i] += n & 1;
    }
    return ans;
}
