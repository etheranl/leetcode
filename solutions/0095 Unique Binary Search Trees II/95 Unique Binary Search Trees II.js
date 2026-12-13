/**
 * @desc see:https://leetcode.com/problems/unique-binary-search-trees-ii/description/
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number} n
 * @return {TreeNode[]}
 */
var generateTrees = function (n) {
  const build = (lo, hi) => {
    if (lo > hi) return [null];
    const trees = [];
    for (let root = lo; root <= hi; root++) {
      const lefts = build(lo, root - 1), rights = build(root + 1, hi);
      for (const left of lefts) for (const right of rights) trees.push(new TreeNode(root, left, right));
    }
    return trees;
  };
  return build(1, n);
};
