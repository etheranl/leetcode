/**
 * @desc see:https://leetcode.com/problems/reverse-words-in-a-string-iii/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  return s.split(' ').map((word) => word.split('').reverse().join('')).join(' ');
};
