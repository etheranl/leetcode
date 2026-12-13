/**
 * @desc see:https://leetcode.com/problems/xor-operation-in-an-array/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @return {number}
 */
function xorOperation(n, start) {
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans ^= start + 2 * i;
    }
    return ans;
}
