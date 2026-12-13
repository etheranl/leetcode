/**
 * @desc see:https://leetcode.com/problems/valid-square/description/
 */

/**
 * @param {number[]} p1
 * @param {number[]} p2
 * @param {number[]} p3
 * @param {number[]} p4
 * @return {boolean}
 */
var validSquare = function (p1, p2, p3, p4) {
  const points = [p1, p2, p3, p4], dists = [];
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) dists.push((points[i][0] - points[j][0]) ** 2 + (points[i][1] - points[j][1]) ** 2);
  }
  dists.sort((a, b) => a - b);
  return dists[0] > 0 && dists[0] === dists[3] && dists[4] === dists[5] && dists[4] === 2 * dists[0];
};
