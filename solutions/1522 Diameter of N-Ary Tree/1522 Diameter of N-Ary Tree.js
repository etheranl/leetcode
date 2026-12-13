/**
 * @desc see:https://leetcode.com/problems/diameter-of-n-ary-tree/description/
 */

/**
 * // Definition for a _Node.
 * function _Node(val, children) {
 *    this.val = val === undefined ? 0 : val;
 *    this.children = children === undefined ? [] : children;
 * };
 */

/**
 * @param {_Node} root
 * @return {number}
 */
var diameter = function(root) {
  let maxDiameter = 0;
  dfs(root);
  return maxDiameter;

  function dfs(node) {
    if (!node) return 0;

    const depths = node.children.map(child => dfs(child)).sort((a, b) => b - a);

    const currentDiameter = depths.length >= 2 ? depths[0] + depths[1] : depths[0] || 0;
    maxDiameter = Math.max(maxDiameter, currentDiameter);

    return (depths[0] || 0) + 1;
  }
};
