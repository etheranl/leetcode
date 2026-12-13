/**
 * @desc see:https://leetcode.com/problems/elimination-game/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var lastRemaining = function (n) {
  let head = 1, step = 1, remaining = n, fromLeft = true;
  while (remaining > 1) {
    if (fromLeft || remaining % 2 === 1) head += step;
    remaining = Math.floor(remaining / 2);
    step *= 2;
    fromLeft = !fromLeft;
  }
  return head;
};
