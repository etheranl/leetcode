/**
 * @desc see:https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/
 */

/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
function isPrefixString(s, words) {
    const t = [];
    const n = s.length;
    let m = 0;
    for (const w of words){
        m += w.length;
        if (m > n) {
            return false;
        }
        t.push(w);
        if (m === n) {
            return s === t.join('');
        }
    }
    return false;
}
