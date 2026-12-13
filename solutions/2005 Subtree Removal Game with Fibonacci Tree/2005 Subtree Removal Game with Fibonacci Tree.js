/**
 * @desc see:https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var findGameWinner = function(n) {
  return n % 6 !== 1;
};
