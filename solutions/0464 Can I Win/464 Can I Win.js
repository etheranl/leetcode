/**
 * @desc see:https://leetcode.com/problems/can-i-win/description/
 */

/**
 * @param {number} maxChoosableInteger
 * @param {number} desiredTotal
 * @return {boolean}
 */
var canIWin = function (maxChoosableInteger, desiredTotal) {
  if (desiredTotal <= 0) return true;
  if (maxChoosableInteger * (maxChoosableInteger + 1) / 2 < desiredTotal) return false;
  const memo = new Int8Array(1 << maxChoosableInteger);
  const win = (used, remain) => {
    if (memo[used]) return memo[used] === 1;
    for (let i = maxChoosableInteger; i >= 1; i--) {
      const bit = 1 << (i - 1);
      if (used & bit) continue;
      if (i >= remain || !win(used | bit, remain - i)) {
        memo[used] = 1;
        return true;
      }
    }
    memo[used] = -1;
    return false;
  };
  return win(0, desiredTotal);
};
