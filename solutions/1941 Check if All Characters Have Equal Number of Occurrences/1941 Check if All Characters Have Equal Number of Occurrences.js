/**
 * @desc see:https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function areOccurrencesEqual(s) {
    const cnt = Array(26).fill(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
    const v = cnt.find((v)=>v);
    return cnt.every((x)=>!x || v === x);
}
