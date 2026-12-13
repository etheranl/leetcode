/**
 * @desc see:https://leetcode.com/problems/perfect-rectangle/description/
 */

/**
 * @param {number[][]} rectangles
 * @return {boolean}
 */
var isRectangleCover = function (rectangles) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, area = 0;
  const corners = new Set();
  const toggle = (x, y) => {
    const key = x + ',' + y;
    if (!corners.delete(key)) corners.add(key);
  };
  for (const [x1, y1, x2, y2] of rectangles) {
    minX = Math.min(minX, x1);
    minY = Math.min(minY, y1);
    maxX = Math.max(maxX, x2);
    maxY = Math.max(maxY, y2);
    area += (x2 - x1) * (y2 - y1);
    toggle(x1, y1);
    toggle(x1, y2);
    toggle(x2, y1);
    toggle(x2, y2);
  }
  if (area !== (maxX - minX) * (maxY - minY) || corners.size !== 4) return false;
  return [[minX, minY], [minX, maxY], [maxX, minY], [maxX, maxY]].every(([x, y]) => corners.has(x + ',' + y));
};
