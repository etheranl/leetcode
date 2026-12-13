/**
 * @desc see:https://leetcode.com/problems/clone-graph/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */
/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function (node) {
  if (!node) return null;
  const copies = new Map([[node, new _Node(node.val)]]);
  const stack = [node];
  while (stack.length) {
    const cur = stack.pop();
    for (const neighbor of cur.neighbors) {
      if (!copies.has(neighbor)) {
        copies.set(neighbor, new _Node(neighbor.val));
        stack.push(neighbor);
      }
      copies.get(cur).neighbors.push(copies.get(neighbor));
    }
  }
  return copies.get(node);
};
