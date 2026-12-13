/**
 * @desc see:https://leetcode.com/problems/reverse-prefix-of-word/description/
 */

/**
 * @param {string} word
 * @param {character} ch
 * @return {string}
 */
function reversePrefix(word, ch) {
    const i = word.indexOf(ch) + 1;
    if (!i) {
        return word;
    }
    return [
        ...word.slice(0, i)
    ].reverse().join('') + word.slice(i);
}
