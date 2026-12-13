/**
 * @desc see:https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestSubstring = function (s, k) {
  let best = 0;
  for (let unique = 1; unique <= 26; unique++) {
    const count = new Array(26).fill(0);
    let left = 0, distinct = 0, atLeastK = 0;
    for (let right = 0; right < s.length; right++) {
      const r = s.charCodeAt(right) - 97;
      if (count[r]++ === 0) distinct++;
      if (count[r] === k) atLeastK++;
      while (distinct > unique) {
        const l = s.charCodeAt(left++) - 97;
        if (count[l] === k) atLeastK--;
        if (--count[l] === 0) distinct--;
      }
      if (distinct === atLeastK) best = Math.max(best, right - left + 1);
    }
  }
  return best;
};
