/**
 * @desc see:https://leetcode.com/problems/building-boxes/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var minimumBoxes = function(n) {
  if (n < 4) return n;

  let baseSize = 0;
  let totalBoxes = 0;
  const triangular = k => k * (k + 1) / 2;

  while (totalBoxes + triangular(baseSize + 1) <= n) {
    baseSize++;
    totalBoxes += triangular(baseSize);
  }

  const remaining = n - totalBoxes;
  let extraFloor = 0;

  while (triangular(extraFloor) < remaining) extraFloor++;

  return triangular(baseSize) + extraFloor;
};
