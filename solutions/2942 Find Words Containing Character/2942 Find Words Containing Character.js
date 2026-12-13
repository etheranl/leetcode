/**
 * @desc see:https://leetcode.com/problems/find-words-containing-character/description/
 */

/**
 * @param {string[]} words
 * @param {character} x
 * @return {number[]}
 */
function findWordsContaining(words, x) {
    return words.flatMap((w, i)=>w.includes(x) ? [
            i
        ] : []);
}
