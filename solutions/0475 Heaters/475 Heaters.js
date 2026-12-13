/**
 * @desc see:https://leetcode.com/problems/heaters/description/
 */

/**
 * @param {number[]} houses
 * @param {number[]} heaters
 * @return {number}
 */
var findRadius = function (houses, heaters) {
  houses.sort((a, b) => a - b);
  heaters.sort((a, b) => a - b);
  let radius = 0, j = 0;
  for (const house of houses) {
    while (j + 1 < heaters.length && Math.abs(heaters[j + 1] - house) <= Math.abs(heaters[j] - house)) j++;
    radius = Math.max(radius, Math.abs(heaters[j] - house));
  }
  return radius;
};
