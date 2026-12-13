/**
 * @desc see:https://leetcode.com/problems/total-hamming-distance/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var totalHammingDistance = function (nums) {
  let total = 0;
  for (let bit = 0; bit < 31; bit++) {
    let ones = 0;
    for (const num of nums) ones += (num >> bit) & 1;
    total += ones * (nums.length - ones);
  }
  return total;
};
