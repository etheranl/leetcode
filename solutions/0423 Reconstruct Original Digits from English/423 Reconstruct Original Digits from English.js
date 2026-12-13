/**
 * @desc see:https://leetcode.com/problems/reconstruct-original-digits-from-english/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var originalDigits = function (s) {
  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;
  const c = (ch) => count[ch] || 0;
  const digits = new Array(10).fill(0);
  digits[0] = c('z');
  digits[2] = c('w');
  digits[4] = c('u');
  digits[6] = c('x');
  digits[8] = c('g');
  digits[3] = c('h') - digits[8];
  digits[5] = c('f') - digits[4];
  digits[7] = c('s') - digits[6];
  digits[1] = c('o') - digits[0] - digits[2] - digits[4];
  digits[9] = c('i') - digits[5] - digits[6] - digits[8];
  return digits.map((n, d) => String(d).repeat(n)).join('');
};
