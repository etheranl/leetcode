/**
 * @desc see:https://leetcode.com/problems/remove-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function removePalindromeSub(s) {
    for(let i = 0, j = s.length - 1; i < j; ++i, --j){
        if (s[i] !== s[j]) {
            return 2;
        }
    }
    return 1;
}
