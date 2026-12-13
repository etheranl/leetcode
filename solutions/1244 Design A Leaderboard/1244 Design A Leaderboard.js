/**
 * @desc see:https://leetcode.com/problems/design-a-leaderboard/description/
 */

var Leaderboard = function() {
  this.scores = new Map();
};

/**
 * @param {number} playerId
 * @param {number} score
 * @return {void}
 */
Leaderboard.prototype.addScore = function(playerId, score) {
  this.scores.set(playerId, (this.scores.get(playerId) || 0) + score);
};

/**
 * @param {number} K
 * @return {number}
 */
Leaderboard.prototype.top = function(K) {
  const sortedScores = Array.from(this.scores.values()).sort((a, b) => b - a);
  return sortedScores.slice(0, K).reduce((sum, score) => sum + score, 0);
};

/**
 * @param {number} playerId
 * @return {void}
 */
Leaderboard.prototype.reset = function(playerId) {
  this.scores.delete(playerId);
};
