/**
 * @desc see:https://leetcode.com/problems/cycle-length-queries-in-a-tree/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var cycleLengthQueries = function(n, queries) {
  const result = [];

  for (const [a, b] of queries) {
    let x = a;
    let y = b;
    let pathLength = 1;

    while (x !== y) {
      if (x > y) {
        x = Math.floor(x / 2);
      } else {
        y = Math.floor(y / 2);
      }
      pathLength++;
    }

    result.push(pathLength);
  }

  return result;
};
