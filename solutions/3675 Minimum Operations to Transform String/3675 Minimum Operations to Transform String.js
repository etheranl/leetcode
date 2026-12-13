/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minOperations(s) {
    let ans = 0;
    for (const c of s){
        if (c !== 'a') {
            ans = Math.max(ans, 26 - (c.charCodeAt(0) - 97));
        }
    }
    return ans;
}
