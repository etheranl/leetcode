/**
 * @desc see:https://leetcode.com/problems/encode-and-decode-strings/description/
 */

/**
 * Encodes a list of strings to a single string.
 *
 * @param {string[]} strs
 * @return {string}
 */
var encode = function(strs) {
  return strs.map(str => `${str.length}:${str}`).join('');
};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
var decode = function(s) {
  const result = [];
  let i = 0;

  while (i < s.length) {
    const colon = s.indexOf(':', i);
    const len = parseInt(s.slice(i, colon));
    result.push(s.slice(colon + 1, colon + 1 + len));
    i = colon + 1 + len;
  }

  return result;
};
