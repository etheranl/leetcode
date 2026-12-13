/**
 * @desc see:https://leetcode.com/problems/count-valid-substrings-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function(s) {
  let result = 0;
  let last = -1;
  for (let i = 0; i < s.length; i++) {
    if (i >= 2 && s[i - 2] === 'a' && s[i - 1] === 'b' && s[i] === 'c') {
      last = i - 2;
    }
    result += i - last;
  }
  return result;
};
