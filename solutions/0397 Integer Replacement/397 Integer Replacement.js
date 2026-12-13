/**
 * @desc see:https://leetcode.com/problems/integer-replacement/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var integerReplacement = function (n) {
  let steps = 0;
  while (n !== 1) {
    if (n % 2 === 0) n /= 2;
    else if (n === 3 || n % 4 === 1) n--;
    else n++;
    steps++;
  }
  return steps;
};
