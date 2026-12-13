/**
 * @desc see:https://leetcode.com/problems/check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/description/
 */

/**
 * @param {string} sentence
 * @param {string} searchWord
 * @return {number}
 */
function isPrefixOfWord(sentence, searchWord) {
    const ss = sentence.split(/\s/);
    const n = ss.length;
    for(let i = 0; i < n; i++){
        if (ss[i].startsWith(searchWord)) {
            return i + 1;
        }
    }
    return -1;
}
