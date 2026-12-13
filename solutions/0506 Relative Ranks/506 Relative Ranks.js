/**
 * @desc see:https://leetcode.com/problems/relative-ranks/description/
 */

/**
 * @param {number[]} score
 * @return {string[]}
 */
var findRelativeRanks = function (score) {
  const medals = ['Gold Medal', 'Silver Medal', 'Bronze Medal'], result = new Array(score.length);
  score.map((s, i) => i).sort((a, b) => score[b] - score[a]).forEach((idx, rank) => {
    result[idx] = rank < 3 ? medals[rank] : String(rank + 1);
  });
  return result;
};
