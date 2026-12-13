/**
 * @desc see:https://leetcode.com/problems/nth-digit/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var findNthDigit = function (n) {
  let digits = 1, count = 9, start = 1;
  while (n > digits * count) {
    n -= digits * count;
    digits++;
    count *= 10;
    start *= 10;
  }
  const number = start + Math.floor((n - 1) / digits);
  return Number(String(number)[(n - 1) % digits]);
};
