/**
 * @desc see:https://leetcode.com/problems/counting-words-with-a-given-prefix/description/
 */

/**
 * @param {string[]} words
 * @param {string} pref
 * @return {number}
 */
function prefixCount(words, pref) {
    return words.reduce((r, s)=>r += s.startsWith(pref) ? 1 : 0, 0);
}
