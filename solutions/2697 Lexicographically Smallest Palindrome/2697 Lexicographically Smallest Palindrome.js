/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-palindrome/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function makeSmallestPalindrome(s) {
    const cs = s.split('');
    for(let i = 0, j = s.length - 1; i < j; ++i, --j){
        cs[i] = cs[j] = s[i] < s[j] ? s[i] : s[j];
    }
    return cs.join('');
}
