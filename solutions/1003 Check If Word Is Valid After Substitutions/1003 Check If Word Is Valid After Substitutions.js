/**
 * @desc see:https://leetcode.com/problems/check-if-word-is-valid-after-substitutions/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
    if (s.length % 3 !== 0) {
        return false;
    }
    const t = [];
    for (const c of s){
        t.push(c);
        if (t.slice(-3).join('') === 'abc') {
            t.splice(-3);
        }
    }
    return t.length === 0;
}
