/**
 * @desc see:https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/
 */

/**
 * @param {string[]} words
 * @param {string} chars
 * @return {number}
 */
function countCharacters(words, chars) {
    const idx = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const cnt = new Array(26).fill(0);
    for (const c of chars){
        cnt[idx(c)]++;
    }
    let ans = 0;
    for (const w of words){
        const wc = new Array(26).fill(0);
        let ok = true;
        for (const c of w){
            if (++wc[idx(c)] > cnt[idx(c)]) {
                ok = false;
                break;
            }
        }
        if (ok) {
            ans += w.length;
        }
    }
    return ans;
}
