/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/description/
 */

/**
 * @param {string[]} sentences
 * @return {number}
 */
function mostWordsFound(sentences) {
    return sentences.reduce((r, s)=>Math.max(r, [
            ...s
        ].reduce((r, c)=>r + (c === ' ' ? 1 : 0), 1)), 0);
}
