/**
 * @desc see:https://leetcode.com/problems/fibonacci-number/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var fib = function (n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
};
