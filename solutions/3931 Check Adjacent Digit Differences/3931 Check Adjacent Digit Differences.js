/**
 * @desc see:https://leetcode.com/problems/check-adjacent-digit-differences/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isAdjacentDiffAtMostTwo(s) {
    for(let i = 1; i < s.length; i++){
        if (Math.abs(Number(s[i]) - Number(s[i - 1])) > 2) {
            return false;
        }
    }
    return true;
}
