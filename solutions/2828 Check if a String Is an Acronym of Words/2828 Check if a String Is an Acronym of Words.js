/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/description/
 */

/**
 * @param {string[]} words
 * @param {string} s
 * @return {boolean}
 */
function isAcronym(words, s) {
    return words.map((w)=>w[0]).join('') === s;
}
