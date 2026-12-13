/**
 * @desc see:https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/description/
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
 * @param {_Node} quadTree1
 * @param {_Node} quadTree2
 * @return {_Node}
 */
var intersect = function (quadTree1, quadTree2) {
  if (quadTree1.isLeaf) return quadTree1.val ? quadTree1 : quadTree2;
  if (quadTree2.isLeaf) return quadTree2.val ? quadTree2 : quadTree1;
  const topLeft = intersect(quadTree1.topLeft, quadTree2.topLeft);
  const topRight = intersect(quadTree1.topRight, quadTree2.topRight);
  const bottomLeft = intersect(quadTree1.bottomLeft, quadTree2.bottomLeft);
  const bottomRight = intersect(quadTree1.bottomRight, quadTree2.bottomRight);
  const kids = [topLeft, topRight, bottomLeft, bottomRight];
  if (kids.every((kid) => kid.isLeaf && kid.val === topLeft.val)) return new _Node(topLeft.val, true, null, null, null, null);
  return new _Node(false, false, topLeft, topRight, bottomLeft, bottomRight);
};
