/**
 * @desc see:https://leetcode.com/problems/find-right-interval/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var findRightInterval = function (intervals) {
  const starts = intervals.map(([start], i) => [start, i]).sort((a, b) => a[0] - b[0]);
  return intervals.map(([, end]) => {
    let lo = 0, hi = starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid][0] < end) lo = mid + 1; else hi = mid;
    }
    return lo === starts.length ? -1 : starts[lo][1];
  });
};
