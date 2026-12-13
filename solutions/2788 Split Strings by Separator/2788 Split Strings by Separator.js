/**
 * @desc see:https://leetcode.com/problems/split-strings-by-separator/description/
 */

/**
 * @param {string[]} words
 * @param {character} separator
 * @return {string[]}
 */
function splitWordsBySeparator(words, separator) {
    return words.flatMap((w)=>w.split(separator).filter((s)=>s.length > 0));
}
