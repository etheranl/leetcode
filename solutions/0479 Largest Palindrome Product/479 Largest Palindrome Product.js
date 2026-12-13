/**
 * @desc see:https://leetcode.com/problems/largest-palindrome-product/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var largestPalindrome = function (n) {
  if (n === 1) return 9;
  const base = 10 ** n;
  for (let z = 2; z < base; z++) {
    const upper = base - z;
    const lower = Number(String(upper).split('').reverse().join(''));
    const disc = z * z - 4 * lower;
    if (disc < 0) continue;
    const root = Math.round(Math.sqrt(disc));
    if (root * root === disc) return ((upper % 1337) * (base % 1337) + lower) % 1337;
  }
  return -1;
};
