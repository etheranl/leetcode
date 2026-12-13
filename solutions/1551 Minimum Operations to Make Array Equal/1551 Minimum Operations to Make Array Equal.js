/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minOperations(n) {
    let ans = 0;
    for(let i = 0; i < n >> 1; ++i){
        ans += n - (i << 1 | 1);
    }
    return ans;
}
