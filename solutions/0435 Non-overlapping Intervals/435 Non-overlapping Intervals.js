/**
 * @desc see:https://leetcode.com/problems/non-overlapping-intervals/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function (intervals) {
  intervals.sort((a, b) => a[1] - b[1]);
  let end = -Infinity, kept = 0;
  for (const [start, finish] of intervals) {
    if (start >= end) {
      kept++;
      end = finish;
    }
  }
  return intervals.length - kept;
};
