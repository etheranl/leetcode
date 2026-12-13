/**
 * @desc see:https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
var maxSubstrings = function(word) {
  const first = new Int32Array(26).fill(-1);
  let ans = 0;
  for (let i = 0; i < word.length; i++) {
    const c = word.charCodeAt(i) - 97;
    if (first[c] === -1) {
      first[c] = i;
    } else if (i - first[c] + 1 >= 4) {
      ans++;
      first.fill(-1);
    }
  }
  return ans;
};
