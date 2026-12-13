/**
 * @desc see:https://leetcode.com/problems/replace-the-substring-for-balanced-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var balancedString = function(s) {
  const target = s.length / 4;
  const charCount = { Q: 0, W: 0, E: 0, R: 0 };

  for (const char of s) {
    charCount[char]++;
  }

  if (Object.values(charCount).every(count => count === target)) return 0;

  let result = s.length;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    charCount[s[right]]--;

    while (left <= right && Object.values(charCount).every(count => count <= target)) {
      result = Math.min(result, right - left + 1);
      charCount[s[left]]++;
      left++;
    }
  }

  return result;
};
