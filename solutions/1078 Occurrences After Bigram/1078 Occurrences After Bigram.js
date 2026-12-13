/**
 * @desc see:https://leetcode.com/problems/occurrences-after-bigram/description/
 */

/**
 * @param {string} text
 * @param {string} first
 * @param {string} second
 * @return {string[]}
 */
function findOcurrences(text, first, second) {
    const words = text.split(' ');
    const n = words.length;
    const ans = [];
    for(let i = 0; i < n - 2; i++){
        if (words[i] === first && words[i + 1] === second) {
            ans.push(words[i + 2]);
        }
    }
    return ans;
}
