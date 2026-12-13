/**
 * @desc see:https://leetcode.com/problems/reverse-vowels-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function (s) {
  const vowels = new Set('aeiouAEIOU'), chars = s.split('');
  let l = 0, r = chars.length - 1;
  while (l < r) {
    if (!vowels.has(chars[l])) l++;
    else if (!vowels.has(chars[r])) r--;
    else {
      [chars[l], chars[r]] = [chars[r], chars[l]];
      l++;
      r--;
    }
  }
  return chars.join('');
};
