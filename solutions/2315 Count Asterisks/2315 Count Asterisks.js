/**
 * @desc see:https://leetcode.com/problems/count-asterisks/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countAsterisks(s) {
    let ans = 0;
    let ok = 1;
    for (const c of s){
        if (c === '*') {
            ans += ok;
        } else if (c === '|') {
            ok ^= 1;
        }
    }
    return ans;
}
