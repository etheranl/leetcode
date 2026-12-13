/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function minTimeToType(word) {
    let a = 'a'.charCodeAt(0);
    let ans = word.length;
    for (const c of word){
        const d = Math.abs(c.charCodeAt(0) - a);
        ans += Math.min(d, 26 - d);
        a = c.charCodeAt(0);
    }
    return ans;
}
