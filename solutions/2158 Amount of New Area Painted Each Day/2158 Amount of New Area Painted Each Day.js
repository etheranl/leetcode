/**
 * @desc see:https://leetcode.com/problems/amount-of-new-area-painted-each-day/description/
 */

/**
 * @param {number[][]} paint
 * @return {number[]}
 */
var amountPainted = function(paint) {
  const intervals = new Map();
  const result = [];

  for (const [start, end] of paint) {
    let left = start;
    let right = end;
    let paintAmount = right - left;

    const keys = Array.from(intervals.keys()).sort((a, b) => a - b);
    const toRemove = [];
    let merged = false;

    for (const key of keys) {
      const value = intervals.get(key);

      if (key > right || value < left) continue;

      if (!merged && key <= left && value >= left) {
        left = Math.min(left, key);
        right = Math.max(right, value);
        paintAmount = Math.max(0, end - Math.max(start, value));
        toRemove.push(key);
        merged = true;
      } else if (key >= left && key < right) {
        paintAmount -= Math.min(right, value) - key;
        right = Math.max(right, value);
        toRemove.push(key);
      } else if (value > left && value <= right) {
        paintAmount -= value - Math.max(left, key);
        left = Math.min(left, key);
        toRemove.push(key);
      }
    }

    for (const key of toRemove) {
      intervals.delete(key);
    }

    intervals.set(left, right);
    result.push(Math.max(0, paintAmount));
  }

  return result;
};
