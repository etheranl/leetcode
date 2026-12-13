/**
 * @desc see:https://leetcode.com/problems/beautiful-arrangement/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countArrangement = function (n) {
  const memo = new Map();
  const count = (pos, used) => {
    if (pos > n) return 1;
    if (memo.has(used)) return memo.get(used);
    let total = 0;
    for (let num = 1; num <= n; num++) {
      const bit = 1 << num;
      if (!(used & bit) && (num % pos === 0 || pos % num === 0)) total += count(pos + 1, used | bit);
    }
    memo.set(used, total);
    return total;
  };
  return count(1, 0);
};
