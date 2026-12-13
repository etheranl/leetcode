/**
 * @desc see:https://leetcode.com/problems/matchsticks-to-square/description/
 */

/**
 * @param {number[]} matchsticks
 * @return {boolean}
 */
var makesquare = function (matchsticks) {
  const total = matchsticks.reduce((a, b) => a + b, 0);
  if (total % 4) return false;
  const side = total / 4, sides = [0, 0, 0, 0];
  matchsticks.sort((a, b) => b - a);
  if (matchsticks[0] > side) return false;
  const place = (index) => {
    if (index === matchsticks.length) return true;
    for (let i = 0; i < 4; i++) {
      if (sides[i] + matchsticks[index] > side || (i > 0 && sides[i] === sides[i - 1])) continue;
      sides[i] += matchsticks[index];
      if (place(index + 1)) return true;
      sides[i] -= matchsticks[index];
    }
    return false;
  };
  return place(0);
};
