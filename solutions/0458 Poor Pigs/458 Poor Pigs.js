/**
 * @desc see:https://leetcode.com/problems/poor-pigs/description/
 */

/**
 * @param {number} buckets
 * @param {number} minutesToDie
 * @param {number} minutesToTest
 * @return {number}
 */
var poorPigs = function (buckets, minutesToDie, minutesToTest) {
  const states = Math.floor(minutesToTest / minutesToDie) + 1;
  let pigs = 0;
  for (let covered = 1; covered < buckets; covered *= states) pigs++;
  return pigs;
};
