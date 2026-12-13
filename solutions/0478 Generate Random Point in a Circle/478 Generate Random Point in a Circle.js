/**
 * @desc see:https://leetcode.com/problems/generate-random-point-in-a-circle/description/
 */

/**
 * @param {number} radius
 * @param {number} x_center
 * @param {number} y_center
 */
var Solution = function (radius, x_center, y_center) {
  this.radius = radius;
  this.x = x_center;
  this.y = y_center;
};

/**
 * @return {number[]}
 */
Solution.prototype.randPoint = function () {
  const r = this.radius * Math.sqrt(Math.random()), theta = 2 * Math.PI * Math.random();
  return [this.x + r * Math.cos(theta), this.y + r * Math.sin(theta)];
};
