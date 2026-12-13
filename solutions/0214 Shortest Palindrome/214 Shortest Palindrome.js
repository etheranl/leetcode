/**
 * @desc see:https://leetcode.com/problems/shortest-palindrome/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var shortestPalindrome = function (s) {
  const reversed = s.split('').reverse().join('');
  const combined = s + '#' + reversed;
  const fail = new Array(combined.length).fill(0);
  for (let i = 1, k = 0; i < combined.length; i++) {
    while (k > 0 && combined[i] !== combined[k]) k = fail[k - 1];
    if (combined[i] === combined[k]) k++;
    fail[i] = k;
  }
  return reversed.slice(0, s.length - fail[combined.length - 1]) + s;
};
