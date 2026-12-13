/**
 * @desc see:https://leetcode.com/problems/describe-the-painting/description/
 */

/**
 * @param {number[][]} segments
 * @return {number[][]}
 */
var splitPainting = function(segments) {
  const events = [];
  for (const [start, end, color] of segments) {
    events.push([start, color]);
    events.push([end, -color]);
  }

  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const result = [];
  let currentSum = 0;
  let prevPoint = events[0][0];

  for (const [point, color] of events) {
    if (currentSum > 0 && point > prevPoint) {
      result.push([prevPoint, point, currentSum]);
    }
    currentSum += color;
    prevPoint = point;
  }

  return result;
};
