/**
 * @desc see:https://leetcode.com/problems/substring-matching-pattern/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
function hasMatch(s, p) {
    let i = 0;
    for (const t of p.split('*')){
        const j = s.indexOf(t, i);
        if (j === -1) {
            return false;
        }
        i = j + t.length;
    }
    return true;
}
