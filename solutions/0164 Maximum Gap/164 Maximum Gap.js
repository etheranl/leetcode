/**
 * @desc see:https://leetcode.com/problems/maximum-gap/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function (nums) {
  const n = nums.length;
  if (n < 2) return 0;
  let min = Infinity, max = -Infinity;
  for (const num of nums) {
    if (num < min) min = num;
    if (num > max) max = num;
  }
  if (min === max) return 0;
  const size = Math.max(1, Math.floor((max - min) / (n - 1)));
  const count = Math.floor((max - min) / size) + 1;
  const lows = new Array(count).fill(Infinity), highs = new Array(count).fill(-Infinity);
  for (const num of nums) {
    const idx = Math.floor((num - min) / size);
    if (num < lows[idx]) lows[idx] = num;
    if (num > highs[idx]) highs[idx] = num;
  }
  let best = 0, prev = highs[0];
  for (let i = 1; i < count; i++) {
    if (lows[i] === Infinity) continue;
    best = Math.max(best, lows[i] - prev);
    prev = highs[i];
  }
  return best;
};
