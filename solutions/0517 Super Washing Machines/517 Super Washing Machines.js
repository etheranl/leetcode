/**
 * @desc see:https://leetcode.com/problems/super-washing-machines/description/
 */

/**
 * @param {number[]} machines
 * @return {number}
 */
var findMinMoves = function (machines) {
  const total = machines.reduce((a, b) => a + b, 0), n = machines.length;
  if (total % n) return -1;
  const target = total / n;
  let moves = 0, balance = 0;
  for (const load of machines) {
    balance += load - target;
    moves = Math.max(moves, Math.abs(balance), load - target);
  }
  return moves;
};
