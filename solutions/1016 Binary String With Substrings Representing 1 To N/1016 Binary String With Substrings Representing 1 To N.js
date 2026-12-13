/**
 * @desc see:https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/description/
 */

/**
 * @param {string} s
 * @param {number} n
 * @return {boolean}
 */
function queryString(s, n) {
    if (n > 1000) {
        return false;
    }
    for(let i = n; i > n / 2; --i){
        if (s.indexOf(i.toString(2)) === -1) {
            return false;
        }
    }
    return true;
}
