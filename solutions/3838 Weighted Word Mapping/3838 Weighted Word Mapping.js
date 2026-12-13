/**
 * @desc see:https://leetcode.com/problems/weighted-word-mapping/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
function mapWordWeights(words, weights) {
    const ans = [];
    for (const w of words){
        let s = 0;
        for (const c of w){
            s = (s + weights[c.charCodeAt(0) - 97]) % 26;
        }
        ans.push(String.fromCharCode(97 + (25 - s)));
    }
    return ans.join('');
}
