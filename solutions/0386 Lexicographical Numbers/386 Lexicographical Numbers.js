/**
 * @desc see:https://leetcode.com/problems/lexicographical-numbers/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var lexicalOrder = function (n) {
  const result = [];
  let cur = 1;
  for (let i = 0; i < n; i++) {
    result.push(cur);
    if (cur * 10 <= n) cur *= 10;
    else {
      while (cur % 10 === 9 || cur >= n) cur = Math.floor(cur / 10);
      cur++;
    }
  }
  return result;
};
