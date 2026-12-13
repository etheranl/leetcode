/**
 * @desc see:https://leetcode.com/problems/longest-subsequence-with-limited-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var answerQueries = function(nums, queries) {
  nums.sort((a, b) => a - b);
  const prefixSums = [0];
  for (const num of nums) {
    prefixSums.push(prefixSums.at(-1) + num);
  }

  const result = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = Math.floor((left + right + 1) / 2);
      if (prefixSums[mid] <= queries[i]) {
        left = mid;
      } else {
        right = mid - 1;
      }
    }
    result[i] = left;
  }

  return result;
};
