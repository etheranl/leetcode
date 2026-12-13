/**
 * @desc see:https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function removeAlmostEqualCharacters(word) {
    let ans = 0;
    for(let i = 1; i < word.length; ++i){
        if (Math.abs(word.charCodeAt(i) - word.charCodeAt(i - 1)) < 2) {
            ++ans;
            ++i;
        }
    }
    return ans;
}
