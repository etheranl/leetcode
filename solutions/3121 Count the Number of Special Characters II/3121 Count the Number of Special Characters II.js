/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-ii/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function numberOfSpecialChars(word) {
    const first = Array.from({
        length: 'z'.charCodeAt(0) + 1
    }, ()=>0);
    const last = Array.from({
        length: 'z'.charCodeAt(0) + 1
    }, ()=>0);
    for(let i = 0; i < word.length; ++i){
        const j = word.charCodeAt(i);
        if (first[j] === 0) {
            first[j] = i + 1;
        }
        last[j] = i + 1;
    }
    let ans = 0;
    for(let i = 0; i < 26; ++i){
        const a = 'a'.charCodeAt(0) + i;
        const b = 'A'.charCodeAt(0) + i;
        if (last[a] && last[a] < first[b]) {
            ++ans;
        }
    }
    return ans;
}
