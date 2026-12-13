/**
 * @desc see:https://leetcode.com/problems/distribute-candies/description/
 */

/**
 * @param {number[]} candyType
 * @return {number}
 */
var distributeCandies = function (candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
};
