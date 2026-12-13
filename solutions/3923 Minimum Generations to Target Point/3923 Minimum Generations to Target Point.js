/**
 * @desc see:https://leetcode.com/problems/minimum-generations-to-target-point/description/
 */

/**
 * @param {number[][]} points
 * @param {number[]} target
 * @return {number}
 */
var minGenerations = function(points, target) {
  const encode = (x, y, z) => x * 49 + y * 7 + z;
  const targetCode = encode(target[0], target[1], target[2]);
  const seen = new Uint8Array(343);
  const pts = [];
  for (const [x, y, z] of points) {
    const c = encode(x, y, z);
    if (c === targetCode) return 0;
    if (!seen[c]) {
      seen[c] = 1;
      pts.push([x, y, z]);
    }
  }
  let k = 0, total = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i === total) {
      total = pts.length;
      k++;
    }
    const [x1, y1, z1] = pts[i];
    for (let j = 0; j < i; j++) {
      const [x2, y2, z2] = pts[j];
      const nx = (x1 + x2) >> 1;
      const ny = (y1 + y2) >> 1;
      const nz = (z1 + z2) >> 1;
      const c = encode(nx, ny, nz);
      if (seen[c]) continue;
      if (c === targetCode) return k;
      seen[c] = 1;
      pts.push([nx, ny, nz]);
    }
  }
  return -1;
};
