/**
 * @desc see:https://leetcode.com/problems/maximum-score-from-removing-stones/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var maximumScore = function(a, b, c) {
  const piles = [a, b, c].sort((x, y) => y - x);
  let score = 0;

  while (piles[0] > 0 && piles[1] > 0) {
    piles[0]--;
    piles[1]--;
    score++;
    piles.sort((x, y) => y - x);
  }

  return score;
};
