/**
 * @desc see:https://leetcode.com/problems/construct-quad-tree/description/
 */

/**
 * // Definition for a QuadTree node.
 * function _Node(val,isLeaf,topLeft,topRight,bottomLeft,bottomRight) {
 *    this.val = val;
 *    this.isLeaf = isLeaf;
 *    this.topLeft = topLeft;
 *    this.topRight = topRight;
 *    this.bottomLeft = bottomLeft;
 *    this.bottomRight = bottomRight;
 * };
 */
/**
 * @param {number[][]} grid
 * @return {_Node}
 */
var construct = function (grid) {
  const build = (r, c, size) => {
    const first = grid[r][c];
    let uniform = true;
    for (let i = r; i < r + size && uniform; i++) {
      for (let j = c; j < c + size; j++) {
        if (grid[i][j] !== first) {
          uniform = false;
          break;
        }
      }
    }
    if (uniform) return new _Node(first === 1, true, null, null, null, null);
    const half = size / 2;
    return new _Node(true, false, build(r, c, half), build(r, c + half, half), build(r + half, c, half), build(r + half, c + half, half));
  };
  return build(0, 0, grid.length);
};
