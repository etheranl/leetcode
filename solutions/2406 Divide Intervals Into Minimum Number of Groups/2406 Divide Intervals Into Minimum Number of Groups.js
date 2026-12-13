/**
 * @desc see:https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/description/
 */

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var minGroups = function(intervals) {
  const events = [];
  for (const [start, end] of intervals) {
    events.push([start, 1]);
    events.push([end + 1, -1]);
  }

  events.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);

  let activeIntervals = 0;
  let result = 0;
  for (const [time, change] of events) {
    activeIntervals += change;
    result = Math.max(result, activeIntervals);
  }

  return result;
};
