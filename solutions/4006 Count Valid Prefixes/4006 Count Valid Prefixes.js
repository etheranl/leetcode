/**
 * @desc see:https://leetcode.com/problems/count-valid-prefixes/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countValidPrefixes(s) {
    let ans = 0;
    let t = 0;
    for (const c of s){
        t += c === '1' ? 1 : -1;
        if (Math.abs(t) <= 1) {
            ans++;
        }
    }
    return ans;
}
