/**
 * @desc see:https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/
 */

/**
 * @param {string[]} word1
 * @param {string[]} word2
 * @return {boolean}
 */
function arrayStringsAreEqual(word1, word2) {
    return word1.join('') === word2.join('');
}
