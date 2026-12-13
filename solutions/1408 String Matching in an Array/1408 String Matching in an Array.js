/**
 * @desc see:https://leetcode.com/problems/string-matching-in-an-array/description/
 */

/**
 * @param {string[]} words
 * @return {string[]}
 */
function stringMatching(words) {
    const ans = [];
    const n = words.length;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (words[j].includes(words[i]) && i !== j) {
                ans.push(words[i]);
                break;
            }
        }
    }
    return ans;
}
