/**
 * @desc see:https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var findIntegers = function (n) {
  const fib = [1, 2];
  for (let i = 2; i < 32; i++) fib[i] = fib[i - 1] + fib[i - 2];
  let count = 0, prevBit = 0;
  for (let bit = 30; bit >= 0; bit--) {
    if (n & (1 << bit)) {
      count += fib[bit];
      if (prevBit) return count;
      prevBit = 1;
    } else prevBit = 0;
  }
  return count + 1;
};
