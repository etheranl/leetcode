/**
 * @desc see:https://leetcode.com/problems/valid-palindrome-iv/description/
 */

function makePalindrome(s) {
    let cnt = 0;
    let i = 0;
    let j = s.length - 1;
    for(; i < j; ++i, --j){
        if (s[i] != s[j]) {
            ++cnt;
        }
    }
    return cnt <= 2;
}
