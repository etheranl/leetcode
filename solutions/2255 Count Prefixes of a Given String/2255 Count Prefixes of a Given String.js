/**
 * @desc see:https://leetcode.com/problems/count-prefixes-of-a-given-string/description/
 */

/**
 * @param {string[]} words
 * @param {string} s
 * @return {number}
 */
function countPrefixes(words, s) {
    return words.filter((w)=>s.startsWith(w)).length;
}
