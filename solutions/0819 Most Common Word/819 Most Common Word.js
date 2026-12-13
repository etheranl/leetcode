/**
 * @desc see:https://leetcode.com/problems/most-common-word/description/
 */

/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @return {string}
 */
function mostCommonWord(paragraph, banned) {
    const s = paragraph.toLocaleLowerCase();
    const map = new Map();
    const set = new Set(banned);
    for (const word of s.split(/[^A-z]/)){
        if (word === '' || set.has(word)) {
            continue;
        }
        map.set(word, (map.get(word) ?? 0) + 1);
    }
    return [
        ...map.entries()
    ].reduce((r, v)=>v[1] > r[1] ? v : r, [
        '',
        0
    ])[0];
}
