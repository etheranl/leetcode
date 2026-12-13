/**
 * @desc see:https://leetcode.com/problems/n-ary-tree-postorder-traversal/description/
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
 * @return {number[]}
 */
var postorder = function (root) {
  const result = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    for (const child of node.children) stack.push(child);
  }
  return result.reverse();
};
