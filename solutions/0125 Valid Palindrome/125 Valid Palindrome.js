/**
 * @desc see:https://leetcode.com/problems/valid-palindrome/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
  const isAlnum = (ch) => /[a-z0-9]/i.test(ch);
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (!isAlnum(s[l])) l++;
    else if (!isAlnum(s[r])) r--;
    else if (s[l++].toLowerCase() !== s[r--].toLowerCase()) return false;
  }
  return true;
};
