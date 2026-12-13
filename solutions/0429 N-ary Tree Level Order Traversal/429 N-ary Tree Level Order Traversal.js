/**
 * @desc see:https://leetcode.com/problems/n-ary-tree-level-order-traversal/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */
/**
 * @param {_Node|null} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    const next = [];
    result.push(level.map((node) => node.val));
    for (const node of level) next.push(...node.children);
    level = next;
  }
  return result;
};
