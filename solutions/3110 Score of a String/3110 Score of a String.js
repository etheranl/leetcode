/**
 * @desc see:https://leetcode.com/problems/score-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function scoreOfString(s) {
    let ans = 0;
    for(let i = 1; i < s.length; ++i){
        ans += Math.abs(s.charCodeAt(i) - s.charCodeAt(i - 1));
    }
    return ans;
}
