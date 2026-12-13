/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-visible-points/description/
 */

/**
 * @param {number[][]} points
 * @param {number} angle
 * @param {number[]} location
 * @return {number}
 */
var visiblePoints = function(points, angle, location) {
  const angles = [];
  let originPoints = 0;
  const [x0, y0] = location;

  for (const [x, y] of points) {
    if (x === x0 && y === y0) {
      originPoints++;
      continue;
    }
    const radian = Math.atan2(y - y0, x - x0);
    const degree = (radian * 180) / Math.PI;
    angles.push(degree);
    angles.push(degree + 360);
  }

  angles.sort((a, b) => a - b);
  const threshold = angle;
  let maxVisible = 0;
  let left = 0;

  for (let right = 0; right < angles.length; right++) {
    while (angles[right] - angles[left] > threshold) {
      left++;
    }
    maxVisible = Math.max(maxVisible, right - left + 1);
  }

  return maxVisible + originPoints;
};
