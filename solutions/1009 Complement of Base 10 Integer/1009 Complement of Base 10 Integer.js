/**
 * @desc see:https://leetcode.com/problems/complement-of-base-10-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function bitwiseComplement(n) {
    if (n === 0) {
        return 1;
    }
    let ans = 0;
    for(let i = 0; n; n >>= 1){
        ans |= (n & 1 ^ 1) << i++;
    }
    return ans;
}
