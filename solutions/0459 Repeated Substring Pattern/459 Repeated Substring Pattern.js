/**
 * @desc see:https://leetcode.com/problems/repeated-substring-pattern/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function (s) {
  return (s + s).slice(1, -1).includes(s);
};
