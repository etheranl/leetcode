/**
 * @desc see:https://leetcode.com/problems/largest-integer-with-given-digit-sum/description/
 */

/**
 * @param {number} n
 * @param {number} s
 * @return {number}
 */
function largestInteger(n, s) {
    if (n * 9 < s) {
        return -1;
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const x = Math.min(s, 9);
        ans = ans * 10 + x;
        s -= x;
    }
    return ans;
}
