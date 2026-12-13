/**
 * @desc see:https://leetcode.com/problems/license-key-formatting/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var licenseKeyFormatting = function (s, k) {
  const chars = s.replace(/-/g, '').toUpperCase(), parts = [];
  for (let end = chars.length; end > 0; end -= k) parts.push(chars.slice(Math.max(0, end - k), end));
  return parts.reverse().join('-');
};
