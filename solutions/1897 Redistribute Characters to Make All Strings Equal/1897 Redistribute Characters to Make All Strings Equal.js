/**
 * @desc see:https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/description/
 */

/**
 * @param {string[]} words
 * @return {boolean}
 */
function makeEqual(words) {
    const cnt = {};
    for (const w of words){
        for (const c of w){
            cnt[c] = (cnt[c] || 0) + 1;
        }
    }
    const n = words.length;
    return Object.values(cnt).every((v)=>v % n === 0);
}
