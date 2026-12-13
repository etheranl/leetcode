/**
 * @desc see:https://leetcode.com/problems/number-of-excellent-pairs/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countExcellentPairs = function(nums, k) {
  const map = new Map();
  const set = new Set(nums);

  for (const num of set) {
    const bits = num.toString(2).split('0').join('').length;
    map.set(bits, (map.get(bits) || 0) + 1);
  }

  let result = 0;
  for (const [i, countI] of map) {
    for (const [j, countJ] of map) {
      if (i + j >= k) {
        result += countI * countJ;
      }
    }
  }

  return result;
};
