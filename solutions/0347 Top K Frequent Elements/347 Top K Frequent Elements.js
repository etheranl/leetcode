/**
 * @desc see:https://leetcode.com/problems/top-k-frequent-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {
  const count = new Map();
  for (const num of nums) count.set(num, (count.get(num) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of count) buckets[freq].push(num);
  const result = [];
  for (let freq = buckets.length - 1; freq > 0 && result.length < k; freq--) result.push(...buckets[freq]);
  return result.slice(0, k);
};
