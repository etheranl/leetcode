/**
 * @desc see:https://leetcode.com/problems/erect-the-fence/description/
 */

/**
 * @param {number[][]} trees
 * @return {number[][]}
 */
var outerTrees = function (trees) {
  if (trees.length <= 3) return trees;
  trees.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const hull = [];
  for (const p of trees) {
    while (hull.length >= 2 && cross(hull[hull.length - 2], hull[hull.length - 1], p) < 0) hull.pop();
    hull.push(p);
  }
  const lowerSize = hull.length;
  for (let i = trees.length - 2; i >= 0; i--) {
    const p = trees[i];
    while (hull.length > lowerSize && cross(hull[hull.length - 2], hull[hull.length - 1], p) < 0) hull.pop();
    hull.push(p);
  }
  return [...new Set(hull)];
};
