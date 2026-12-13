/**
 * @desc see:https://leetcode.com/problems/reverse-words-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  return s.trim().split(/\s+/).reverse().join(' ');
};
