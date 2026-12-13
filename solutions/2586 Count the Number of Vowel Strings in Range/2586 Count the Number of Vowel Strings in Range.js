/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/description/
 */

/**
 * @param {string[]} words
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
function vowelStrings(words, left, right) {
    let ans = 0;
    const check = [
        'a',
        'e',
        'i',
        'o',
        'u'
    ];
    for(let i = left; i <= right; ++i){
        const w = words[i];
        if (check.includes(w[0]) && check.includes(w.at(-1))) {
            ++ans;
        }
    }
    return ans;
}
