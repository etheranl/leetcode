/**
 * @desc see:https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
function appendCharacters(s, t) {
    let j = 0;
    for (const c of s){
        if (c === t[j]) {
            ++j;
        }
    }
    return t.length - j;
}
