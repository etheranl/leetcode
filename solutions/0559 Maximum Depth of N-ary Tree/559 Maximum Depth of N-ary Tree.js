/**
 * @desc see:https://leetcode.com/problems/maximum-depth-of-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val === undefined ? null : val;
 *    this.children = children === undefined ? null : children;
 * };
 */
/**
 * @param {_Node|null} root
 * @return {number}
 */
var maxDepth = function (root) {
  let depth = 0, level = root ? [root] : [];
  while (level.length) {
    depth++;
    const next = [];
    for (const node of level) next.push(...node.children);
    level = next;
  }
  return depth;
};
