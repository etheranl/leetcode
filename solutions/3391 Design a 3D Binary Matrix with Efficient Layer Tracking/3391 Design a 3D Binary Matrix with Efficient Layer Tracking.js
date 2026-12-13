/**
 * @desc see:https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/
 */

/**
 * @param {number} n
 */
var Matrix3D = function(n) {
  this.n = n;
  this.matrix = new Set();
  this.layerCounts = new Array(n).fill(0);
};

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {void}
 */
Matrix3D.prototype.setCell = function(x, y, z) {
  const key = `${x},${y},${z}`;
  if (!this.matrix.has(key)) {
    this.matrix.add(key);
    this.layerCounts[x]++;
  }
};

/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {void}
 */
Matrix3D.prototype.unsetCell = function(x, y, z) {
  const key = `${x},${y},${z}`;
  if (this.matrix.has(key)) {
    this.matrix.delete(key);
    this.layerCounts[x]--;
  }
};

/**
 * @return {number}
 */
Matrix3D.prototype.largestMatrix = function() {
  const maxCount = Math.max(...this.layerCounts);
  for (let i = this.n - 1; i >= 0; i--) {
    if (this.layerCounts[i] === maxCount) {
      return i;
    }
  }
  return this.n - 1;
};
