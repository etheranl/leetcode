/**
 * @desc see:https://leetcode.com/problems/longest-repeating-character-replacement/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
  const count = new Array(26).fill(0);
  let left = 0, maxCount = 0;
  for (let right = 0; right < s.length; right++) {
    maxCount = Math.max(maxCount, ++count[s.charCodeAt(right) - 65]);
    if (right - left + 1 - maxCount > k) count[s.charCodeAt(left++) - 65]--;
  }
  return s.length - left;
};
