/**
 * @desc see:https://leetcode.com/problems/count-and-say/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function (n) {
  let cur = '1';
  for (let i = 1; i < n; i++) {
    let next = '';
    for (let j = 0; j < cur.length;) {
      let k = j;
      while (k < cur.length && cur[k] === cur[j]) k++;
      next += (k - j) + cur[j];
      j = k;
    }
    cur = next;
  }
  return cur;
};
